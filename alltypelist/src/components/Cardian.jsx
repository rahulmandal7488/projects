import React from 'react'

const Cardian = () => {
    let cardian = [
        {
            id: 1,
            question: "What is Netflix?",
            answer: "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more – on thousands of internet-connected devices."
        },
        {
            id: 2,
            question: "How much does Netflix cost?",
            answer: "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one low monthly price. Plans range from ₹149 to ₹649 a month. No extra costs, no contracts."
        },
        {
            id: 3,
            question: "Where can I watch?",
            answer: "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles."
        }
    ]
  return (
    <>
    {
        cardian.map((cardianItem)=>{
            return (
                <div key={cardianItem.id}>
                    <h3>{cardianItem.question}</h3>
                    <p>{cardianItem.answer}</p>
                </div>
            )
        })
    }
    </>
  )
}

export default Cardian
