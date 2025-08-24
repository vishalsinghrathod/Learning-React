import { useState } from "react";
function Toggle() {
    let [isVisible, SetisVisible] = useState(true);

    return (
        <div>
            <button onClick={() => SetisVisible(!isVisible)}>
                {isVisible ? "Hide" : "show"}Text
            </button>
            {isVisible && <p>This is a text</p>}
        </div>
    )
}

export default Toggle;
