import { useState } from "react";

const Payment = () => {

    const initialPayment = {
        zaad: false,
        evc: false,
        sahal: false,
    };

    const [paymentMethod, setPaymentMethod] = useState(initialPayment);
    const [/*phone, */ setPhone] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
    };


    return (
        <div className="payment">
            <h2>Pay With</h2>

            <div className={`payment-cards ${paymentMethod.zaad && "selected"}`}
                onClick={() => setPaymentMethod({ ...initialPayment, zaad: true })}
            >
                <div className="payment-card">
                    <h3>Zaad Service</h3>
                </div>
            </div>

            <div className={`payment-cards ${paymentMethod.evc && "selected"}`}
                onClick={() => setPaymentMethod({ ...initialPayment, evc: true })}
            >
                <div className="payment-card">
                    <h3>EVC Plus</h3>
                </div>
            </div>

            <div className={`payment-cards ${paymentMethod.sahal && "selected"}`}
                onClick={() => setPaymentMethod({ ...initialPayment, sahal: true })}
            >
                <div className="payment-card">
                    <h3>Sahal</h3>
                </div>
            </div>

            <form onSubmit={handleSubmit} >
                <input type="text" className="form-control" placeholder="2526..."
                    onChange={(e) => setPhone(e.target.value)}
                />
                <button className="btn-proceed">Proceed!</button>
            </form>
        </div>
    );
};

export default Payment;