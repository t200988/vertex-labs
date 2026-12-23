import TextToSpeech from "../Common/TextToSpeech";

const NewsDetailsInfo = ({ news }) => {
  let content = { blocks: [] };
  let plainText = "";

  try {
    const parsed = JSON.parse(news?.describe || "");

    if (Array.isArray(parsed?.blocks)) {
      content = parsed;
    } else {
      plainText = news?.describe || "";
    }
  } catch {
    plainText = news?.describe || "";
  }

  const readableText = plainText
    ? plainText
    : content.blocks
        .filter((block) =>
          ["header", "paragraph", "list", "quote"].includes(block.type),
        )
        .map((block) => {
          if (block.type === "list") {
            return block.data.items
              ?.map((item) => (typeof item === "string" ? item : item.content))
              .join(". ");
          }

          return block.data.text;
        })
        .filter(Boolean)
        .join(". ");

  return (
    <>
      {/* نسخه موبایل */}
      <div className="w-full min-w-0 break-words lg:hidden">
        {readableText && (
          <div className="mb-5 rounded-[15px] bg-[#F3F7F6] px-3 py-3">
            <TextToSpeech text={readableText} />
          </div>
        )}

        {plainText && (
          <p className="whitespace-pre-line text-justify text-[13px] leading-[2.3] text-[#626D69]">
            {plainText}
          </p>
        )}

        {content.blocks.length === 0 && !plainText && (
          <p className="py-6 text-center text-sm text-gray-500">
            محتوایی برای این خبر ثبت نشده است.
          </p>
        )}

        {content.blocks.map((block) => (
          <div key={block.id}>
            {block.type === "header" && (
              <h2 className="mb-3 mt-7 border-r-[3px] border-[#008C78] pr-3 text-[17px] font-extrabold leading-[1.9] text-[#25332F]">
                {block.data.text}
              </h2>
            )}

            {block.type === "paragraph" && (
              <p className="mt-4 text-justify text-[13px] leading-[2.3] text-[#626D69]">
                {block.data.text}
              </p>
            )}

            {block.type === "list" && (
              <ul className="mt-4 space-y-3 rounded-[16px] bg-[#F7F9F8] px-4 py-4 pr-8 text-[13px] leading-[2.2] text-[#626D69]">
                {block.data.items?.map((item, index) => (
                  <li key={index} className="marker:text-[#008C78]">
                    {typeof item === "string" ? item : item.content}
                  </li>
                ))}
              </ul>
            )}

            {block.type === "quote" && (
              <blockquote className="my-5 rounded-l-[15px] border-r-[3px] border-[#008C78] bg-[#F3F7F6] px-4 py-4">
                <p className="text-justify text-[13px] leading-[2.2] text-[#4E5B56]">
                  {block.data.text}
                </p>

                {block.data.caption && (
                  <span className="mt-3 block text-xs text-gray-500">
                    {block.data.caption}
                  </span>
                )}
              </blockquote>
            )}
          </div>
        ))}
      </div>

      {/* نسخه دسکتاپ */}
      <div className="hidden w-full min-w-0 lg:block">
        {readableText && (
          <div className="mb-5">
            <TextToSpeech text={readableText} />
          </div>
        )}

        {plainText && (
          <p className="mt-5 whitespace-pre-line text-[clamp(13px,1.2vw,15px)] leading-8 text-[#757474]">
            {plainText}
          </p>
        )}

        {content.blocks.length === 0 && !plainText && (
          <p className="mt-5 text-center text-gray-500">
            محتوایی برای این خبر ثبت نشده است.
          </p>
        )}

        {content.blocks.map((block) => (
          <div key={block.id}>
            {block.type === "header" && (
              <h2 className="mt-8 text-[clamp(18px,2vw,24px)] font-bold leading-relaxed text-[#1E1E1E]">
                {block.data.text}
              </h2>
            )}

            {block.type === "paragraph" && (
              <p className="mt-5 text-[clamp(13px,1.2vw,15px)] leading-8 text-[#757474]">
                {block.data.text}
              </p>
            )}

            {block.type === "list" && (
              <ul className="mt-5 list-disc space-y-3 pr-6 text-[clamp(13px,1.2vw,15px)] leading-8 text-[#757474]">
                {block.data.items?.map((item, index) => (
                  <li key={index}>
                    {typeof item === "string" ? item : item.content}
                  </li>
                ))}
              </ul>
            )}

            {block.type === "quote" && (
              <blockquote className="mt-6 border-r-4 border-gray-300 pr-4">
                <p className="text-[clamp(13px,1.2vw,15px)] leading-8 text-[#555]">
                  {block.data.text}
                </p>

                {block.data.caption && (
                  <span className="mt-3 block text-sm text-gray-500">
                    {block.data.caption}
                  </span>
                )}
              </blockquote>
            )}
          </div>
        ))}
      </div>
    </>
  );
};

export default NewsDetailsInfo;
