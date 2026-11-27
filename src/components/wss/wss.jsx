import "./wss.css";
import wssImage from "../../assets/images/wss.png";

function WSS() {

    return (

        <section
            className="wss"
            id="wss"
        >

            <div className="wssTop">

                <div className="wssImage">

                    <img
                        src={wssImage}
                        alt="Waste Segregation System"
                    />

                </div>

                <div className="wssText">

                    <span>

                        WASTE SEGREGATION SYSTEM

                    </span>

                    <h2>

                        Better Segregation = Better Biogas

                    </h2>

                    <p>

                        The quality of biogas starts with the quality of the feedstock.
                        Our Waste Segregation System separates organic waste from
                        plastics, metals, glass and other contaminants before it
                        reaches the digester. This protects pumps and agitators,
                        keeps the digestion process stable, and increases biogas yield
                        and the quality of the fertilizer produced.

                    </p>

                </div>

            </div>

        </section>

    )

}

export default WSS;