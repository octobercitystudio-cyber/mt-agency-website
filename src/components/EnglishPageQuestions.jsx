import { englishPages } from '../seo/englishPages';

export default function EnglishPageQuestions({ path }) {
  return <section className="public-faq container" aria-label="Common questions">
    <h2>Common questions</h2>
    <div>{englishPages[path].faq.map(([question, answer]) =>
      <details key={question}><summary>{question}</summary><p>{answer}</p></details>
    )}</div>
  </section>;
}
