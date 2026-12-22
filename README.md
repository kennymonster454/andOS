# andOS

andOS is a desktop-style new-tab experience based on the open-source BrowOS project by Allysun. It keeps the original app/window system and adds a mobile-first layout, account sign-in, and a startup update check.

## Account archive

andOS downloads `accounts.zip` from this repository. The archive must contain an `accounts.json` file at its root. Use a password-protected ZIP with the password `password`.

Example `accounts.json`:

```json
{ "accounts": [{ "username": "demo", "password": "change-this-example-password" }] }
```

The extension checks the supplied account name and password against this archive. Do not put real or sensitive passwords in a public GitHub repository. The ZIP password is included in the extension and can be recovered by anyone who inspects it; this is only suitable for test accounts, not private account security.

## Updates

The startup screen checks `version.json` in this repository and opens GitHub Releases when a newer version is available. A new-tab page cannot silently replace its own installed extension.

## Credits and license

andOS modifies BrowOS by Allysun. Original third-party app credits and license notices remain. The repository's GPL-3.0 license is preserved.
