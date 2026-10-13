import { Resend } from "resend";

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const contactEmail = process.env.CONTACT_EMAIL;

  if (!apiKey || !contactEmail) {
    return new Response(
      "버셀(또는 .env)에 RESEND_API_KEY · CONTACT_EMAIL 이 있는지 확인하세요",
      {
        status: 500,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
        },
      }
    );
  }

  try {
    const { name, message } = await request.json();

    const resend = new Resend(apiKey);

    const { error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: contactEmail,
      subject: name ? `[연락] ${name}님의 메시지` : "[연락] 새로운 메시지",
      text: `이름: ${name || "(미입력)"}\n\n하고 싶은 말:\n${message || "(내용 없음)"}`,
    });

    if (error) {
      return new Response(error.message, {
        status: 500,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
        },
      });
    }

    return new Response("보냈어요!", {
      status: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
      },
    });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "전송 중 오류가 발생했습니다.";
    return new Response(message, {
      status: 500,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
      },
    });
  }
}
