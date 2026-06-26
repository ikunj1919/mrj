import { updateParticipant } from "./firestore.js";

export async function markPaymentPaid(id){

    try{

        await updateParticipant(id,{

            paymentStatus:"Paid",

            paymentDate:new Date().toISOString()

        });

        alert("Payment Verified Successfully");

    }catch(err){

        console.log(err);

        alert("Payment Verification Failed");

    }

}