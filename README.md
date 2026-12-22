# andOS

andOS is a desktop-style new-tab experience based on the open-source BrowOS project by Allysun. It keeps the original app/window system and adds a mobile-first layout, account sign-in, account requests by email, and a startup update check.

## Account requests and sign-in

The sign-in screen downloads `accounts.zip` from this repository. The password-protected ZIP contains `accounts.json` at its root and currently starts with an empty account list. The ZIP password is `password`.

People who need an account can enter an account name and age on the sign-in screen and choose **Email account request**. Their email app opens a pre-filled message addressed to `lewskenny@gmail.com`. The request is sent by the user; andOS does not read Gmail or automatically create accounts. The repository owner reviews the request, creates the account record, and updates `accounts.zip`. The user is then able to sign in with the issued andOS-only password.

Example account record:

```json
{
  "accounts": [
    {
      "username": "example",
      "password": "andOS-only-fake-password",
      "age": 14
    }
  ]
}
```

Do not use real passwords. The ZIP password is included in the extension source and can be recovered by anyone inspecting it, so this archive is suitable only for fictional/test accounts and is not a secure place for sensitive personal information.

## Updates

The startup screen checks `version.json` in this repository and opens GitHub Releases when a newer version is available. A new-tab page cannot silently replace its own installed extension.

## Credits and license

andOS modifies BrowOS by Allysun. Original third-party app credits and license notices remain. The repository's GPL-3.0 license is preserved.
