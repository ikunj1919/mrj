import QRCode from "https://cdn.jsdelivr.net/npm/qrcode@1.5.3/+esm";

export async function generateTicket(participant){

    const qrData = JSON.stringify({

        id:participant.registrationId,

        name:participant.name,

        category:participant.category,

        mobile:participant.mobile

    });

    const qr = await QRCode.toDataURL(qrData);

    return {

        registrationId:participant.registrationId,

        qr:qr,

        participant:participant

    };

}