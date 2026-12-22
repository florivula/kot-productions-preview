# The holding page at www.kotproductions.com

Read back from the live page on 22 Dec 2026 (its source was on no machine we could reach), plus one line in the
footer: the Airise credit. It is a direct upload, no git build: Cloudflare Pages project `kotproductions`, on the
flori@ai-rise.ai account.

    XDG_CONFIG_HOME=~/.config/wrangler-ai-rise CLOUDFLARE_ACCOUNT_ID=<ai-rise account> \
      npx wrangler pages deploy holding --project-name kotproductions --branch main

Undo: Pages keeps the earlier deployment (`dc3b51cb`, Sep 2026); roll back to it in the dashboard.
Jon's site: nothing goes live without Flori's word.
