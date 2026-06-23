import { BrowserRouter, Routes, Route } from "react-router-dom";

import PushEng from "../Page/PushEng";

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<PushEng />} />
            </Routes>
        </BrowserRouter>
    );
}