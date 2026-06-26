const SHEET_URL =
"https://script.google.com/macros/s/AKfycbxvzidzVOEZT5JffpO3S8bLWq-TCX9NaG25g2neyHa3cB1n7xOusumR3kTkAnKvHDKPjQ/exec";

export async function saveToGoogleSheet(data) {
    try {
        const response = await fetch(SHEET_URL, {
            method: "POST",
            headers: {
                "Content-Type": "text/plain"
            },
            body: JSON.stringify(data)
        });

        const result = await response.text();
        console.log(result);
        return true;
    } catch (error) {
        console.log(error);
        return false;
    }
}