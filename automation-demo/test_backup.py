import tempfile
import unittest
from pathlib import Path
from backup import load_inventory, mock_retrieve, run


class BackupTests(unittest.TestCase):
    def test_mock_backup_and_transfer(self):
        inventory = load_inventory(Path(__file__).with_name("inventory.example.json"))
        delivered = {}
        with tempfile.TemporaryDirectory() as directory:
            result = run(inventory, Path(directory), mock_retrieve, delivered.__setitem__)
            self.assertEqual(result, 0)
            files = list(Path(directory).glob("*.cfg"))
            self.assertEqual(len(files), 2)
            for path in files:
                self.assertEqual(path.read_bytes(), delivered[path.name])

    def test_empty_backup_fails(self):
        with tempfile.TemporaryDirectory() as directory:
            self.assertEqual(run([{"label": "demo"}], Path(directory), lambda _: b""), 1)
            self.assertEqual(list(Path(directory).iterdir()), [])

    def test_inventory_rejects_path_traversal(self):
        with tempfile.TemporaryDirectory() as directory:
            inventory = Path(directory) / "inventory.json"
            inventory.write_text('[{"label":"../bad","host":"example.invalid"}]')
            with self.assertRaises(ValueError):
                load_inventory(inventory)


if __name__ == "__main__":
    unittest.main()
