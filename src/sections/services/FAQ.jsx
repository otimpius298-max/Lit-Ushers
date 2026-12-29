import { useState } from "react";
import SectionLayOut from "../../components/navigation/SectionLayOut";

const questions = [
    {question: "How far ahead should we book?", answer: "As early as you can. Weekends and wedding season fill quickly, but get in touch even for short notice."},
    {question: "How many Ushers do we need?", answer: "It depends on your guest numbers and venue. Share the details and we will recommend a team size."},
    {question: "Do you work outside Kampala?", answer: "Yes. Tell us your venue and we will confirm availability."},
    {question: "What do the Ushers wear?", answer: "A smart, uniform look that matches the tone of your event. We can coordinate colours on request."}
];

export default function FAQ() {
    const [openQuestion, setOpenQuestion] = useState(null);

    function toggle(question) {
        setOpenQuestion(openQuestion === question ? null : question);
    }

    return (
        <SectionLayOut title="FAQ" description="Good Questions">
            <div className="flex flex-col justify-center px-5 md:px-50">
                {questions.map(faq => (
                    <div key={faq.question} className="border-b py-4">
                        <button
                            type="button"
                            onClick={() => toggle(faq.question)}
                            aria-expanded={openQuestion === faq.question}
                            className="flex w-full justify-between text-left font-medium"
                        >
                            {faq.question}
                            <span>{openQuestion === faq.question ? " - " : "+"}</span>
                        </button>

                        {openQuestion === faq.question && (
                            <p className="mt-2 text-gray-600">{faq.answer}</p>
                        )}
                    </div>
                ))}
            </div>
        </SectionLayOut>
    );
}