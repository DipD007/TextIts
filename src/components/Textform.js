import React, { useState } from 'react';

export default function Textform(props) {
    const [text, setText] = useState('');
    const [copyStatus, setCopyStatus] = useState(''); // State to track copy status
    const [alertMessage, setAlertMessage] = useState(''); // State to track alert message
    const [alertType, setAlertType] = useState(''); // State to track alert type (success, danger, info, etc.)

    const handleUpClick = () => {
        let newText = text.toUpperCase();
        setText(newText);
    };

    const handleLwClick = () => {
        let newText = text.toLowerCase();
        setText(newText);
    };

    const handleOnChange = (event) => {
        setText(event.target.value);
    };

    const handleReverse = () => {
        let newText = text.split('').reverse().join('');
        setText(newText);
    };

    const handleRemoveSpaces = () => {
        let newText = text.replace(/\s+/g, ' ').trim();
        setText(newText);
    };

    const handleClear = () => {
        setText('');
    };

    const handleCapitalize = () => {
        let newText = text.replace(/\b\w/g, (char) => char.toUpperCase());
        setText(newText);
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(text)
            .then(() => {
                setCopyStatus('Copied!');
                setAlertType('success'); // Set success alert
                setAlertMessage('Text copied to clipboard!');
                setTimeout(() => {
                    setCopyStatus('');
                    setAlertMessage('');
                }, 1500); // Timeout set to 1500 milliseconds
            })
            .catch(() => {
                setCopyStatus('Failed to copy');
                setAlertType('danger');
                setAlertMessage('Failed to copy text');
                setTimeout(() => {
                    setCopyStatus('');
                    setAlertMessage('');
                }, 1500); // Timeout set to 1500 milliseconds
            });
    };

    const handleShuffleText = () => {
        let newText = text.split('').sort(() => Math.random() - 0.5).join('');
        setText(newText);
    };

    const handleSentenceCase = () => {
        let newText = text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
        setText(newText);
    };

    const handleRemovePunctuation = () => {
        let newText = text.replace(/[^\w\s]/g, '');
        setText(newText);
    };

    const handleBase64Encode = () => {
        let newText = btoa(text);
        setText(newText);
        setAlertType('info');
        setAlertMessage('Text encoded to Base64');
        setTimeout(() => {
            setAlertMessage('');
        }, 1500); // Timeout set to 1500 milliseconds
    };

    const handleBase64Decode = () => {
        try {
            let newText = atob(text);
            setText(newText);
            setAlertType('info');
            setAlertMessage('Text decoded from Base64');
            setTimeout(() => {
                setAlertMessage('');
            }, 1500); // Timeout set to 1500 milliseconds
        } catch (error) {
            setAlertType('danger');
            setAlertMessage('Invalid Base64 text');
            setTimeout(() => {
                setAlertMessage('');
            }, 1500); // Timeout set to 1500 milliseconds
        }
    };

    const handleCountVowels = () => {
        const vowelCount = (text.match(/[aeiouAEIOU]/g) || []).length;
        setAlertType('info');
        setAlertMessage(`Number of vowels: ${vowelCount}`);
        setTimeout(() => {
            setAlertMessage('');
        }, 1500); // Timeout set to 1500 milliseconds
    };

    const handleTitleCase = () => {
        let newText = text.toLowerCase().replace(/\b(\w)/g, (match) => match.toUpperCase());
        setText(newText);
    };

    const handleCapitalizeSentences = () => {
        let newText = text.replace(/(?:^|\.\s*)([a-z])/g, (match) => match.toUpperCase());
        setText(newText);
    };

    return (
        <>
            <div className='container' style={{ color: props.mode === 'dark' ? 'white' : 'black' }}>
                <h1 className='my-3'>{props.heading}</h1>

                {/* Display Copy Status Alert */}
                {copyStatus && (
                    <div className="alert alert-success my-3" role="alert">
                        {copyStatus}
                    </div>
                )}

                {/* Display Other Alerts */}
                {alertMessage && !copyStatus && (
                    <div className={`alert alert-${alertType} my-3`} role="alert">
                        {alertMessage}
                    </div>
                )}

                <div className="mb-3">
                    <textarea
                        className="form-control"
                        value={text}
                        onChange={handleOnChange}
                        style={{ backgroundColor: props.mode === 'light' ? 'white' : '#343a40', color: props.mode === 'dark' ? 'white' : 'black' }}
                        id="exampleFormControlTextarea1"
                        rows="8"
                    />
                </div>

                <button type="button" className="btn btn-primary mx-2 my-1" onClick={handleUpClick}>Convert to Uppercase</button>
                <button type="button" className="btn btn-primary mx-2 my-1" onClick={handleLwClick}>Convert to Lowercase</button>
                <button type="button" className="btn btn-primary mx-2 my-1" onClick={handleCapitalize}>Capitalize Words</button>
                <button type="button" className="btn btn-primary mx-2 my-1" onClick={handleRemoveSpaces}>Remove Extra Spaces</button>
                <button type="button" className="btn btn-primary mx-2 my-1" onClick={handleReverse}>Reverse Text</button>
                <button type="button" className="btn btn-primary mx-2 my-1" onClick={handleShuffleText}>Shuffle Text</button>
                <button type="button" className="btn btn-primary mx-2 my-1" onClick={handleSentenceCase}>Convert to Sentence Case</button>
                <button type="button" className="btn btn-primary mx-2 my-1" onClick={handleRemovePunctuation}>Remove Punctuation</button>
                <button type="button" className="btn btn-primary mx-2 my-1" onClick={handleBase64Encode}>Encode to Base64</button>
                <button type="button" className="btn btn-primary mx-2 my-1" onClick={handleBase64Decode}>Decode from Base64</button>
                <button type="button" className="btn btn-primary mx-2 my-1" onClick={handleCountVowels}>Count Vowels</button>
                <button type="button" className="btn btn-primary mx-2 my-1" onClick={handleTitleCase}>Convert to Title Case</button>
                <button type="button" className="btn btn-primary mx-2 my-1" onClick={handleCapitalizeSentences}>Capitalize Sentences</button>
                <button type="button" className="btn btn-primary mx-2 my-1" onClick={handleCopy}>Copy to Clipboard</button>
                <button type="button" className="btn btn-danger mx-2 my-1" onClick={handleClear}>Clear Text</button>
            </div>

            <div className='container my-3' style={{ color: props.mode === 'dark' ? 'white' : 'black' }}>
                <h1>Your Text Summary</h1>
                <p>{text.trim().length === 0 ? 0 : text.trim().split(/\s+/).length} words and {text.length} characters</p>
                <p>{0.08 * text.split(" ").length} Minutes take to read</p>
                <h3>Preview</h3>
                <p>{text}</p>
            </div>
        </>
    );
}
