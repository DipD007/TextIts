import React from 'react'

export default function About(props) {
    return (
        <div className="container my-4" style={{ color: props.mode === 'dark' ? 'white' : 'black' }} >
            <section id="about">
                <h1>About TestIts</h1>
                <p>TestIts is a simple, user-friendly online tool designed to help you quickly manipulate text. Whether you need to convert text to uppercase, lowercase, or copy it with ease, TestIts makes text transformation effortless. Our platform provides various features to customize your text the way you need it, offering a smooth and efficient experience for anyone looking to format text on the fly.</p>

                <h2>Features:</h2>
                <ul>
                    <li><strong>Convert text</strong> to <strong>uppercase</strong> or <strong>lowercase</strong>.</li>
                    <li><strong>Copy</strong> the formatted text instantly.</li>
                    <li>Enjoy a range of other text transformation tools, all in one place.</li>
                </ul>

                <p>Whether you're a student, writer, programmer, or simply someone looking to tweak your text, TestIts is the go-to tool for all your text-editing needs.</p>
            </section>

        </div>
    )
}
