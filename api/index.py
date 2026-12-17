import os
from urllib.parse import quote
import aiohttp
from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse

app = FastAPI()

CLIENT_ID = os.getenv("DISCORD_CLIENT_ID", "")
CLIENT_SECRET = os.getenv("DISCORD_CLIENT_SECRET", "")
REDIRECT_URI = os.getenv(
    "DISCORD_REDIRECT_URI",
    "https://sunlove-orcin.vercel.app/callback",
)


def render_page(body: str) -> str:
    return f"""<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Callback Verification</title>
  <style>
    body {{
      margin: 0;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #120822;
      color: #fff;
      font-family: sans-serif;
    }}
    .box {{
      max-width: 420px;
      width: 90%;
      padding: 28px;
      border-radius: 20px;
      background: rgba(168, 85, 247, 0.12);
      border: 1px solid rgba(168, 85, 247, 0.35);
      text-align: center;
    }}
    .avatar {{
      width: 84px;
      height: 84px;
      border-radius: 50%;
      border: 2px solid #c084fc;
      margin-bottom: 14px;
    }}
  </style>
</head>
<body>
  <div class="box">{body}</div>
</body>
</html>"""


@app.get("/", response_class=HTMLResponse)
async def root(state: str = ""):
    auth_url = (
        "https://discord.com/api/oauth2/authorize"
        f"?client_id={CLIENT_ID}"
        f"&redirect_uri={quote(REDIRECT_URI, safe='')}"
        "&scope=identify%20guilds.join"
        "&response_type=code"
        + (f"&state={quote(state, safe='')}" if state else "")
    )
    return render_page(
        f'<h2>OAuth2 Callback Ready</h2><p>กดเพื่อทดสอบล็อกอิน Discord</p><a href="{auth_url}">เริ่มยืนยันตัวตน</a>'
    )


@app.get("/callback", response_class=HTMLResponse)
async def callback(request: Request, code: str | None = None, state: str | None = None):
    if not code:
        return HTMLResponse(
            render_page("<h2>ไม่พบ Code</h2><p>กรุณาเข้าผ่านลิงก์ OAuth2 ของ Discord</p>"),
            status_code=400,
        )

    try:
        async with aiohttp.ClientSession(timeout=aiohttp.ClientTimeout(total=10)) as session:
            async with session.post(
                "https://discord.com/api/oauth2/token",
                data={
                    "client_id": CLIENT_ID,
                    "client_secret": CLIENT_SECRET,
                    "grant_type": "authorization_code",
                    "code": code,
                    "redirect_uri": REDIRECT_URI,
                },
                headers={"Content-Type": "application/x-www-form-urlencoded"},
            ) as token_resp:
                token_data = await token_resp.json()
                access_token = token_data.get("access_token")
                if not access_token:
                    return HTMLResponse(
                        render_page("<h2>แลก Token ไม่สำเร็จ</h2><p>ตรวจสอบ Client ID / Secret และ Redirect URI</p>"),
                        status_code=400,
                    )

            async with session.get(
                "https://discord.com/api/users/@me",
                headers={"Authorization": f"Bearer {access_token}"},
            ) as user_resp:
                user_data = await user_resp.json()

        user_id = str(user_data.get("id", ""))
        username = user_data.get("username", "unknown")
        avatar = user_data.get("avatar")
        avatar_url = (
            f"https://cdn.discordapp.com/avatars/{user_id}/{avatar}.png"
            if user_id and avatar
            else ""
        )

        return render_page(
            f'<img src="{avatar_url}" class="avatar" alt="avatar">'
            f"<h2>ยืนยันสำเร็จ</h2>"
            f"<p>ผู้ใช้: <b>{username}</b> ({user_id})</p>"
            f"<p>State: <code>{state or '-'}</code></p>"
        )
    except Exception as exc:
        return HTMLResponse(
            render_page(f"<h2>เกิดข้อผิดพลาด</h2><p>{exc}</p>"),
            status_code=500,
        )
