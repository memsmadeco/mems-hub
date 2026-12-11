# Incident playbooks

Owners do every step. Claude guides and drafts. Use a device you trust (not the one that may be infected).

## Instagram or Facebook hacked
1. Try to log in. If you can: change password, Settings → Account Center → Password and security → Where you're logged in → log out all; check email/phone on the account weren't changed; turn on 2FA (authenticator app).
2. If you can't: use the official recovery (instagram.com/hacked or facebook.com/hacked), typed by hand. Look for Meta's email about a changed email and use its "secure your account" link only if the sender is really Meta (check in the app's "Emails from Meta" list).
3. Check Page roles / Business settings: remove anyone you don't know.
4. Tell followers in stories once back in: "Ignore DMs from us yesterday" (Claude drafts).
5. Check Windsor and any app connected to the account.

## Google account (memsmadeco@gmail.com) or contact@ compromised
1. Change password; myaccount.google.com → Security → Your devices → sign out unknown; Security Checkup.
2. Gmail: Settings → Forwarding and filters, delete rules you didn't create (attackers hide forwarding rules).
3. Check Drive sharing, connected apps, recovery email/phone.
4. Then check every service that uses this email to log in: Cloudflare, GitHub, Canva, Booth.Events, Windsor.

## Cloudflare or GitHub compromised
1. Change password, check 2FA, revoke all sessions and API tokens you don't recognize.
2. Cloudflare: check members, DNS records (compare with the saved export), Pages settings and variables, Access policies; revoke and recreate the agent service token.
3. GitHub: check collaborators, deploy keys, installed apps, recent commits/pushes; make sure the repo is still private.
4. If the Hub data may have been seen: decide with all owners whether clients must be told.

## Domain or email stopped working
1. Cloudflare → Domain registration: is it expired or transferred? Renew now if expired.
2. DNS: compare with the saved export; restore missing records.
3. Email routing: check rules for contact@.
4. Tell clients with events in the next 2 weeks via another channel (Claude drafts).

## Money: scammed or suspicious payment
1. Call the bank / card / Zelle provider's fraud number (from the card or app, not from an email).
2. Don't send anything else to the person. Don't "refund the difference".
3. Screenshot everything; report the account on the platform used.
4. Finance agent: mark the payment as not received in the Hub until it's really in the account.

## Lost phone or booth iPad
1. Find My → mark as lost / erase if not recoverable.
2. Sign that device out of Google, Instagram, Booth.Events, Cloudflare and the Hub.
3. Booth.Events: remove or unlicense the device in the dashboard (owner does it).
4. Change passwords that were saved on it if it wasn't locked.

## Someone leaves (staff or owner)
Same day: remove from Booth.Events, Drive shares, group chats, the Hub allowed list and any shared account; change shared passwords they knew.
