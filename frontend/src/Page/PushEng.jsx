import "./PushEng.css";

export default function PushEng() {
    return (
        <div className="push-eng-container">
            <div className="input-box">
                <input
                    type="text"
                    placeholder="영어 단어 입력"
                />
            </div>

            <div className="input-box">
                <input
                    type="text"
                    placeholder="뜻 입력"
                />
            </div>
        </div>
    );
}