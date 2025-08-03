import React from "react"
import apple from "../assets/apple.png"
import search from "../assets/search.png"
import bag from "../assets/bag.png"
import "../style/style.css"
import girl from "../assets/girl.png"
import mac from "../assets/mac.png"
import ipad from "../assets/ipad.jpg"
import airpods from "../assets/airpods.jpg"
import airtag from "../assets/airtag.jpg"
import applewatch from "../assets/watch.jpg"
import homepad from "../assets/homepod.jpg"
import access from "../assets/access.jpg"
import tv from "../assets/tv.jpg"
import mac1 from "../assets/image.jpg"
import ima from "../assets/ipad.jpg"
import maa from "../assets/ima.jpg"

function Home(){
    return(
        <div>
            <div className="suriya">
                <img src={apple} alt="" height={"30px"} width={"30px"}/>
                <h2>store</h2>
                <h2>mac</h2>
                <h2>ipad</h2>
                <h2>watch</h2>
                <h2>airpads</h2>
                <h2>tv&home</h2>
                <h2>support</h2>
                <img src={search} alt="" height={"30px"} width={"30px"}/>
                <img src={bag} alt="" height={"30px"} width={"30px"}/>
            

            </div>
            <div className="suri">
                <p className="madhu"> By mac or ipad with education savings, get airpods or an eligible accessory of your choice</p>
            </div>
            <div className="praba">
                <div>
                    <h1 className="jeswin"> <span style={{color:'green'}}>EDUCATION STORE </span>. THE MOST <br></br>POWERFUL TOOLS FOR LEARNING .</h1>
                </div>
                <div className="vin">
                    <div className="sii">
                        <img src={girl} alt="" height={"30px"} width={"30px"}/>
                        <h2 className="nandhu">need shopping help?<br />ask a specialist</h2>
                    </div>
                    <div className="nii">
                        <img src={apple} alt="" height={"30px"} width={"30px"}/>
                        <h2 className="nan">visit an apple store <br /> find one near you </h2>
                    </div>
                </div>
            </div>
            <div className="aa">
                <div>
                    <img src={mac} alt=""height={"80px"} width={"80px"} />
                    <h2>mac</h2>
                </div>
                <div>
                    <img src={ipad} alt="" height={"80px"} width={"80px"}/>
                    <h2>ipad</h2>
                </div>
                <div>
                    <img src={airpods} alt="" height={"80px"} width={"80px"}/>
                    <h2>airpods</h2>
                </div>
                <div>
                    <img src={airtag} alt="" height={"80px"} width={"80px"}/>
                    <h2>airtag</h2>
                </div>
                <div>
                    <img src={applewatch} alt="" height={"80px"} width={"80px"}/>
                    <h2>applewatch</h2>
                </div>
                <div>
                    <img src={access} alt="" height={"80px"} width={"80px"}/>
                    <h2>access</h2>
                </div>
                <div>
                    <img src={homepad} alt="" height={"80px"} width={"80px"}/>
                    <h2>homepad</h2>
                </div>
                <div>
                    <img src={tv} alt="" height={"80px"} width={"80px"}/>
                    <h2 className="bb"> tv</h2>
                </div>
            </div>
            <div className="cc">
                <h2 className="cc">Limited-time offer. Limitless possibilities.</h2>
            </div>
            <div className="devi">
                 <div>
                <div className="poo">
                    <h2 className="maci">SAVE ON MAC AND IPAD FOR COLLEGE,CHOOSE AIRPODS OR AN ELIIBLE ACESSORY.</h2>
                    <img className="swetha"src={mac1} alt="" height={"200px"} width={"250px"} />
                </div>
            </div>
            <div className="poo">
                <h2 className="no">OFFER ELIGIBLE</h2>
                <h1 className="yes">IPAD AIR</h1>
                <h2 className="noo">APPLE INTELLIGENCE</h2>
                <h2 className="yess">FROM $54900.00 WITH EDUCATION SAVINGS</h2>
                <img className="kani" src={ima} alt=""height={"100px"} width={"200px"}/>
            </div>
            <div className="poo">
                <h2 className="ice">OFFER ELIGIBLE</h2>
                <h2 className="ce">IPAD AIR</h2>
                <h2 className="e">APPLE INTELLIGENCE</h2>
                <img className="tea" src={maa} alt="" height={"150px"} width={"200px"} />
            </div>
            </div>
           
        </div>
    )
}
export default Home;