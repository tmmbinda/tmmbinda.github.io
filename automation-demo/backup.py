"""Reconstructed configuration backup example, independent of production code."""

import argparse
from datetime import datetime, timezone
import hashlib
import io
import json
import logging
import os
from pathlib import Path
import re
import tempfile

SHOW_CONFIG = "show running-config"
TIMEOUT = 10
MAX_BYTES = 4 * 1024 * 1024
LOG = logging.getLogger("backup")


def load_inventory(path):
    devices = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(devices, list) or not devices:
        raise ValueError("Inventory must contain at least one device")
    labels = set()
    for device in devices:
        label = device.get("label", "")
        host = device.get("host", "")
        if not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9_-]{0,63}", label) or not host:
            raise ValueError("Device label or host is invalid")
        if label in labels:
            raise ValueError("Device labels must be unique")
        labels.add(label)
    return devices


def ssh_client(host, user):
    import paramiko

    client = paramiko.SSHClient()
    client.load_system_host_keys()
    client.load_host_keys(os.environ["BACKUP_KNOWN_HOSTS"])
    client.set_missing_host_key_policy(paramiko.RejectPolicy())
    try:
        client.connect(
            host, username=user, timeout=TIMEOUT, banner_timeout=TIMEOUT,
            auth_timeout=TIMEOUT, allow_agent=True, look_for_keys=True,
        )
    except Exception:
        client.close()
        raise
    return client


def retrieve(device):
    with ssh_client(device["host"], os.environ["BACKUP_DEVICE_USER"]) as client:
        _, output, errors = client.exec_command(SHOW_CONFIG, timeout=TIMEOUT)
        data = output.read(MAX_BYTES + 1)
        if len(data) > MAX_BYTES or errors.read(1) or output.channel.recv_exit_status() != 0:
            raise RuntimeError("Device command failed or exceeded the size limit")
    if b"\nhostname " not in data and not data.startswith(b"hostname "):
        raise RuntimeError("Response did not resemble a Cisco configuration")
    return data


def deliver(filename, data):
    with ssh_client(os.environ["BACKUP_SFTP_HOST"], os.environ["BACKUP_SFTP_USER"]) as client:
        with client.open_sftp() as sftp:
            sftp.get_channel().settimeout(TIMEOUT)
            directory = os.environ["BACKUP_SFTP_DIRECTORY"].rstrip("/")
            remote = f"{directory}/{filename}"
            partial = remote + ".part"
            sftp.putfo(io.BytesIO(data), partial, file_size=len(data), confirm=True)
            with sftp.open(partial, "rb") as uploaded:
                if digest(uploaded.read(MAX_BYTES + 1)) != digest(data):
                    raise RuntimeError("SFTP transfer checksum mismatch")
            sftp.rename(partial, remote)


def mock_retrieve(device):
    return f"! Sanitized demonstration only\nhostname {device['label']}\n! End of mock configuration\n".encode()


def digest(data):
    return hashlib.sha256(data).hexdigest()


def write_verified(path, data):
    if not data.strip():
        raise ValueError("Empty configuration")
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as output:
        temporary = Path(output.name)
        try:
            output.write(data)
        finally:
            output.close()
    try:
        if digest(temporary.read_bytes()) != digest(data):
            raise RuntimeError("Local backup checksum mismatch")
        temporary.replace(path)
    finally:
        temporary.unlink(missing_ok=True)


def run(devices, output, fetch, transfer=None):
    output.mkdir(mode=0o700, parents=True, exist_ok=True)
    timestamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%S%fZ")
    failures = 0
    for device in devices:
        label = device["label"]
        try:
            data = fetch(device)
            filename = f"{label}-{timestamp}.cfg"
            write_verified(output / filename, data)
            if transfer:
                transfer(filename, data)
            LOG.info("%s backup verified (%d bytes)", label, len(data))
        except Exception as error:
            failures += 1
            LOG.error("%s backup failed (%s)", label, type(error).__name__)
    return 1 if failures else 0


def main():
    logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--inventory", type=Path, default=Path(__file__).with_name("inventory.example.json"))
    parser.add_argument("--output", type=Path, default=Path("backup-output"))
    parser.add_argument("--live", action="store_true", help="Connect to authorized lab equipment")
    parser.add_argument("--sftp", action="store_true", help="Copy to an authorized lab SFTP destination")
    args = parser.parse_args()
    if args.live and not args.output.is_absolute():
        parser.error("--live requires an absolute output path outside the portfolio repository")
    if args.live and args.output.resolve().is_relative_to(Path(__file__).resolve().parents[1]):
        parser.error("Use an output directory outside the portfolio repository")
    if args.sftp and not args.live:
        parser.error("--sftp requires --live")
    try:
        inventory = load_inventory(args.inventory)
        return run(inventory, args.output, retrieve if args.live else mock_retrieve, deliver if args.sftp else None)
    except (OSError, ValueError, TypeError, AttributeError) as error:
        LOG.error("Unable to start backup (%s)", type(error).__name__)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
