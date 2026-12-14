# Configuration backup demonstration

This is a reconstructed example inspired by the portfolio automation case study. It is independent of the original production implementation. The default mode uses simulated inventory and byte strings and makes no network connections.

## Run locally

From this folder, with Python 3.10 or later:

```powershell
python backup.py
python -m unittest -v
```

The mock backups go to `backup-output/`. See `sample-backup.cfg` for an example. The script verifies local archive contents with SHA-256 and logs per-device successes or failures.

## Authorized lab use

Install Paramiko in a virtual environment with `python -m pip install -r requirements.txt`. Supply a lab inventory with hosts you operate and export the variables listed in `.env.example` in the shell. The example file is a reference and is never loaded automatically. Configure verified device and SFTP host keys in the nominated known-hosts file and use SSH agent or key-based access with a least-privilege account. The script rejects unknown host keys. Use an absolute backup output directory outside this repository.

`python backup.py --live --inventory inventory.lab.json --output ABSOLUTE_LAB_OUTPUT_PATH`

Add `--sftp` to copy the backup to the configured lab destination. The transfer writes a temporary file, reads it back for a checksum comparison, then renames it. Provide an existing SFTP directory and restrict access to the output. The direct SSH exec channel is intended for compatible lab devices. Interactive-only network CLI sessions and vendor-specific prompt handling are outside this example. Tests cover mock transfers, empty output, and inventory validation. No live device or SFTP server was used in local testing.
