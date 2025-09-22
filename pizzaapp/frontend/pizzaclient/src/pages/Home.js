import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import ingrediants from './assets/ingrediants.png'
import chef from './assets/-cropped-chef.png'
import watch from './assets/clock.png'
 function Home() {
    return (
        <div className="container">
            <div className="my-5 text-center">
                <h2>Our story</h2>
                <p>
                    We believe in good. We launched Fresh Pan Pizza Best Excuse Awards on our Facebook fan page. Fans were given situations where they had to come up with wacky and fun excuses. The person with the best excuse won the Best Excuse Badge and won Pizzeria’s vouchers. Their enthusiastic response proved that Pizzeria’s Fresh Pan Pizza is the Tastiest Pan Pizza Ever!<br/><br/>
                    Ever since we launched The Tastiest Pan Pizza, ever, people have not been able to resist the softest, cheesiest, crunchiest, butteriest Domino’s Fresh Pan Pizza. They have been leaving the stage in the middle of a performance and even finding excuses to be disqualified in a football match.<br/><br/>
                    We launched Fresh Pan Pizza Best Excuse Awards on our Facebook fan page. Fans were given situations where they had to come up with wacky and fun excuses. The person with the best excuse won the Best Excuse Badge and won Domino’s vouchers. Their enthusiastic response proved that Pizzeria’s Fresh Pan Pizza is the Tastiest Pan Pizza. Ever!
                </p>
            </div>

            {/* Ingredients Section */}
            <div className="row align-items-center my-4">
                <div className="col-md-5 mb-3 mb-md-0">
                    <img src={ingrediants} alt="ingredients" className="img-fluid rounded" />
                </div>
                <div className="col-md-7">
                    <h4>Ingredients</h4>
                    <p>
                        We’re ruthless about goodness. We have no qualms about tearing up a day-old lettuce leaf (straight from the farm), or steaming a baby (carrot). Cut. Cut. Chop Chop. Steam. Steam. Stir. Stir. While they’re still young and fresh – that’s our motto. It makes the kitchen a better place.
                    </p>
                </div>
            </div>

            {/* Chefs Section */}
            <div className="row align-items-center my-4">
                <div className="col-md-7">
                    <h4>Our Chefs</h4>
                    <p>
                        They make sauces sing and salads dance. They create magic with skill, knowledge, passion, and stirring spoons (among other things). They make goodness so good, it doesn’t know what to do with itself. We do though. We send it to you.
                    </p>
                </div>
                <div className="col-md-5 mb-3 mb-md-0">
                    <img src={chef} alt="chef" className="img-fluid rounded" />
                </div>
            </div>

            {/* Delivery Section */}
            <div className="row align-items-center my-4">
                <div className="col-md-5 mb-3 mb-md-0">
                    <img src={watch} alt="watch" className="img-fluid rounded" />
                </div>
                <div className="col-md-7 ">
                    <h4>45 min delivery</h4>
                </div>
            </div>
        </div>
    )
}

export default Home;
