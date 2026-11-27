import "./steps.css";
import { FaArrowRight } from "react-icons/fa";

function Steps() {
    return (
        <section
            className="steps"
            id="steps"
        >
            <div className="stepCard">
                <h3>Collect</h3>
                <p>
                    Organic waste collected from homes, farms and communities
                    is gathered and prepared for sustainable processing.
                </p>
            </div>

            <FaArrowRight className="flowArrow" />

            <div className="stepCard">
                <h3>Convert</h3>
                <p>
                    The biodigester uses anaerobic digestion to break down
                    organic waste naturally, reducing waste volume and
                    producing valuable by-products.
                </p>
            </div>

            <FaArrowRight className="flowArrow" />

            <div className="stepCard">
                <h3>Generate</h3>
                <p>
                    The process generates biogas for renewable energy
                    and nutrient-rich organic fertilizer to support
                    sustainable agriculture.
                </p>
            </div>
        </section>
    );
}

export default Steps;