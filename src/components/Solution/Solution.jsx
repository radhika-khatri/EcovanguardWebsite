import "./Solution.css";
import solutionImage from "../../assets/images/digester.jpg";

function Solution() {

    return (

        <section
            className="solution"
            id="solution"
        >

            <div className="solutionTop">

                <div className="solutionImage">

                    <img
                        src={solutionImage}
                        alt="Biodigester"
                    />

                </div>

                <div className="solutionText">

                    <span>

                        OUR SOLUTION

                    </span>

                    <h2>

                        Organic Waste = Clean Energy

                    </h2>

                    <p>

                        EcoVanguard provides an intelligent biodigestion system that converts
                        organic waste into renewable biogas and nutrient-rich fertilizer.
                        Instead of allowing waste to become an environmental burden,
                        we unlock its potential as a valuable energy resource.

                    </p>

                </div>

            </div>

        </section>

    )

}

export default Solution;