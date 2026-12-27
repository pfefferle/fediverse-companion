# Privacy policy

This policy is for the browser add-on Fediverse Companion, which is called
FediFox for Firefox. It is made by Matthias Pfefferle.

The add-on has no server of its own. I do not get any data from it, and there
are no ads, no tracking and no analytics.

## What is saved in your browser

- **Your accounts:** handle, name, the addresses of your account and the login
  tokens.
- **The registration of the add-on at your server:** a client ID and, if your
  server uses one, a client secret.
- **Your actions:** which posts and accounts you liked, shared or followed with
  the add-on, so that you can undo it.
- **Checked pages:** the addresses of the pages you opened and what was found
  there. An entry is used for 10 minutes and deleted when the next page is
  checked after that.

This data is saved in the storage of the add-on, which is not encrypted.

## What is sent, and to whom

- **To the website you visit:** if a page does not name an ActivityPub version
  that can be read, the add-on requests the address of the page a second time,
  to ask for one. This is the case for most pages, also when you are not logged
  in. Your cookies are not sent.
- **To servers a page or link points to:** if a page names an ActivityPub
  version, an author or a profile (`rel="me"`), the add-on can request these
  addresses. It does the same for a fediverse link you click. These servers see
  your IP address, like with every request.
- **To your own fediverse server:** your login, your likes, shares, follows,
  replies and mentions, and requests for your own lists, to show what you
  already liked or followed. If your server offers a proxy, the add-on looks up
  the addresses from the point above through it, also when you only open a
  page. Your server can then see these addresses. The address of the page
  itself is not sent there, unless the page names it as its ActivityPub
  version.

Your login token is only sent to your own server. What your server does with
your data is up to its own privacy policy. Likes, shares and replies can be
public and are sent on to other servers.

## What the data is used for

Only to find the fediverse version of a page and to run the actions you choose.
The data is not sold, and not used for ads or credit checks. The use of the
data follows the Chrome Web Store User Data Policy, including the Limited Use
requirements.

## How to delete it

"Log out" deletes the account and its tokens from the browser, and asks your
server to revoke the login if it supports that. The registration at your server
and the list of your actions stay in the browser. Remove the add-on to delete
everything. What you posted stays on your server, you can delete it there.

## Questions

Please open an issue on
[GitHub](https://github.com/pfefferle/fediverse-companion/issues).

Last update: December 27, 2026
