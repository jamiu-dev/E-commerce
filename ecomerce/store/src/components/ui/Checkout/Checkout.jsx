import React, { useState } from "react";
import { PaystackButton } from 'react-paystack';
import { useAuth } from "../../../context/authContext";

export default function Checkout() {
    const publicKey = "pk_test_f868b8128e3373b4db2b2924972d50dec06ba717";
    const amount =  200;
    const { user } = useAuth();
    console.log(user)
    const email = user.user.email;
    const name = user.user.name;

    const componentProps = {
        email,
        amount,
        metadata: {
            name,
        },
        publicKey,
        text: "Pay Now",
        onSuccess: (refrence) =>
            console.log("Payment Successful!", refrence),
        onClose: () => console.log("Wait! You need this oil, don't go!!!!"),
    }

    return (
        <div>
            <h2>Checkout page</h2>
            <div>Total Anount: {amount}</div>
            <PaystackButton {...componentProps} />
        </div>
    )
}