const PHRASE =
  "Agentic AI ✦ RAG ✦ Federated learning ✦ LoRA ✦ Model compression ✦ Data engineering ✦ MCP ✦ ";

export default function SkillsTicker() {
  const repeated = PHRASE.repeat(2);
  return (
    <div aria-hidden="true" className="bg-ink text-white py-[22px] overflow-hidden whitespace-nowrap">
      <div className="inline-block w-max font-display font-medium text-xl sm:text-2xl animate-slide">
        <span>{repeated}</span>
        <span>{repeated}</span>
      </div>
    </div>
  );
}
