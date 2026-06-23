import "./PushEng.css";
import { useEffect } from "react";
import axios from "axios";

export default function PushEng() {

    useEffect(() => {
        axios.get("http://127.0.0.1:8000/word")
            .then((res) => {
                console.log(res.data);
            });
    }, []);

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