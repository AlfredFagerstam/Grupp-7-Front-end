// /* Hämtar elementen från kontakt.html */
// const nameInput = document.getElementById("name")
// const phoneInput = document.getElementById("phone")
// const emailInput = document.getElementById("email")
// const messageInput = document.getElementById("message")
// const sendButton = document.getElementById("sendButton")

// /* Tecken som används vid kontroll av namn och telefonnummer */
// const digits = "0123456789"
// const allowedPhoneCharacters = "0123456789+- "

// /* Skriver en text under ett fält och gör den röd eller grön */
// const showValidation = (elementId, text, isValid) => {
//     const validationElement = document.getElementById(elementId)
//     validationElement.textContent = text

//     if (isValid) {
//         validationElement.classList.remove("error")
//         validationElement.classList.add("success")
//     } else {
//         validationElement.classList.remove("success")
//         validationElement.classList.add("error")
//     }
// }

// /* Returnerar true om texten innehåller minst en siffra */
// const hasDigits = (text) => {
//     for (let i = 0; i < text.length; i++) {
//         if (digits.includes(text[i])) {
//             return true
//         }
//     }

//     return false
// }

// /* Returnerar true om alla tecken i texten finns bland de tillåtna tecknen */
// const hasOnlyAllowedCharacters = (text, allowedCharacters) => {
//     for (let i = 0; i < text.length; i++) {
//         const character = text[i]

//         if (allowedCharacters.includes(character) === false) {
//             return false
//         }
//     }

//     return true
// }

// /* Valideringsfunktioner: kontrollerar i ordningen tomt, fel tecken eller format, för kort */
// const validateName = () => {
//     const name = nameInput.value

//     if (name === "") {
//         showValidation("nameValidation", "Namn måste fyllas i", false)
//         return false
//     }

//     if (hasDigits(name)) {
//         showValidation("nameValidation", "Namnet får inte innehålla siffror", false)
//         return false
//     }

//     if (name.length < 2) {
//         showValidation("nameValidation", "Namnet måste vara minst 2 tecken", false)
//         return false
//     }

//     showValidation("nameValidation", "Namnet ser bra ut", true)
//     return true
// }

// const validatePhone = () => {
//     const phone = phoneInput.value

//     if (phone === "") {
//         showValidation("phoneValidation", "Telefonnummer måste fyllas i", false)
//         return false
//     }

//     if (hasOnlyAllowedCharacters(phone, allowedPhoneCharacters) === false) {
//         showValidation("phoneValidation", "Endast siffror, + och - är tillåtna", false)
//         return false
//     }

//     if (phone.length < 6) {
//         showValidation("phoneValidation", "Telefonnumret är för kort", false)
//         return false
//     }

//     showValidation("phoneValidation", "Telefonnumret ser bra ut", true)
//     return true
// }

// const validateEmail = () => {
//     const email = emailInput.value

//     if (email === "") {
//         showValidation("emailValidation", "E-postadress måste fyllas i", false)
//         return false
//     }

//     if (email.includes("@") === false) {
//         showValidation("emailValidation", "E-postadressen måste innehålla @", false)
//         return false
//     }

//     if (email.includes(".") === false) {
//         showValidation("emailValidation", "E-postadressen måste innehålla en punkt", false)
//         return false
//     }

//     showValidation("emailValidation", "E-postadressen ser bra ut", true)
//     return true
// }

// const validateMessage = () => {
//     const message = messageInput.value

//     if (message === "") {
//         showValidation("messageValidation", "Meddelande måste fyllas i", false)
//         return false
//     }

//     if (message.length < 10) {
//         showValidation("messageValidation", "Meddelandet måste vara minst 10 tecken", false)
//         return false
//     }

//     showValidation("messageValidation", "Meddelandet ser bra ut", true)
//     return true
// }

// /* Validerar i realtid medan användaren skriver */
// nameInput.addEventListener("input", () => {
//     validateName()
// })

// phoneInput.addEventListener("input", () => {
//     validatePhone()
// })

// emailInput.addEventListener("input", () => {
//     validateEmail()
// })

// messageInput.addEventListener("input", () => {
//     validateMessage()
// })

// /* Validerar alla fält när användaren klickar på Skicka */
// sendButton.addEventListener("click", () => {
//     const nameOk = validateName()
//     const phoneOk = validatePhone()
//     const emailOk = validateEmail()
//     const messageOk = validateMessage()

//     if (nameOk && phoneOk && emailOk && messageOk) {
//         showValidation("sendResult", "Allt ser bra ut! (Formuläret skickas inte i den här versionen)", true)
//     } else {
//         showValidation("sendResult", "Kontrollera fälten ovan", false)
//     }
// });


/* Hämtar elementen från kontakt.html */
const nameInput = document.getElementById("name")
const phoneInput = document.getElementById("phone")
const emailInput = document.getElementById("email")
const messageInput = document.getElementById("message")
const sendButton = document.getElementById("sendButton")

/* Tecken som används vid kontroll av namn och telefonnummer */
const digits = "0123456789"
const allowedPhoneCharacters = "0123456789+- "

//Minst ett tecken före @, minst ett tecken efter och minst två bokstäver efter punkten
const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9-]+\.[a-zA-Z]{2,}$/

/* Skriver en text under ett fält och gör den röd eller grön */
const showValidation = (elementId, text, isValid) => {
    const validationElement = document.getElementById(elementId)
    validationElement.textContent = text

    if (isValid) {
        validationElement.classList.remove("error")
        validationElement.classList.add("success")
    } else {
        validationElement.classList.remove("success")
        validationElement.classList.add("error")
    }
}

//Returnerar antalet siffror i texten
const countDigits = (text) => {
	let count = 0
	for(let i = 0; i<text.length; i++) {
		if(digits.includes(text[i])) {
			count++
		
		}
	
	}
	return count

}

/* Returnerar true om texten innehåller minst en siffra */
const hasDigits = (text) => {
    for (let i = 0; i < text.length; i++) {
        if (digits.includes(text[i])) {
            return true
        }
    }

    return false
}

/* Returnerar true om alla tecken i texten finns bland de tillåtna tecknen */
const hasOnlyAllowedCharacters = (text, allowedCharacters) => {
    for (let i = 0; i < text.length; i++) {
        const character = text[i]

        if (allowedCharacters.includes(character) === false) {
            return false
        }
    }

    return true
}

/* Valideringsfunktioner: kontrollerar i ordningen tomt, fel tecken eller format, för kort */
const validateName = () => {
    const name = nameInput.value

    if (name === "") {
        showValidation("nameValidation", "Namn måste fyllas i", false)
        return false
    }

    if (hasDigits(name)) {
        showValidation("nameValidation", "Namnet får inte innehålla siffror", false)
        return false
    }

    if (name.length < 2) {
        showValidation("nameValidation", "Namnet måste vara minst 2 tecken", false)
        return false
    }

    showValidation("nameValidation", "Namnet ser bra ut", true)
    return true
}

const validatePhone = () => {
    const phone = phoneInput.value

    if (phone === "") {
        showValidation("phoneValidation", "Telefonnummer måste fyllas i", false)
        return false
    }

    if (hasOnlyAllowedCharacters(phone, allowedPhoneCharacters) === false) {
        showValidation("phoneValidation", "Endast siffror, mellanslag, + och - är tillåtna", false)
        return false
    }

	if(countDigits(phone)<8) {

		showValidation("phoneValidation", "Telefonnumret måste innehålla minst 8 siffror", false)
		return false
	}

    showValidation("phoneValidation", "Telefonnumret ser bra ut", true)
    return true
}

const validateEmail = () => {
    const email = emailInput.value

	if (email === "") {
        showValidation("emailValidation", "E-postadress måste fyllas i", false)
        return false
    	}

	if (email.length < 3) {

		showValidation("emailValidation", "Fortsätt skriva din e-postadress", false)
		return false
	}

	if (emailRegex.test(email) === false) {

	showValidation("emailValidation", "Ange en giltig e-postadress", false)
	return false
	}

    showValidation("emailValidation", "E-postadressen ser bra ut", true)
    return true
}

const validateMessage = () => {
    const message = messageInput.value

    if (message === "") {
        showValidation("messageValidation", "Meddelande måste fyllas i", false)
        return false
    }

    if (message.length < 10) {
        showValidation("messageValidation", "Meddelandet måste vara minst 10 tecken", false)
        return false
    }

    showValidation("messageValidation", "Meddelandet ser bra ut", true)
    return true
}

/* Validerar i realtid medan användaren skriver */
nameInput.addEventListener("input", () => {
    validateName()
})

phoneInput.addEventListener("input", () => {
    validatePhone()
})

emailInput.addEventListener("input", () => {
    validateEmail()
})

messageInput.addEventListener("input", () => {
    validateMessage()
})

/* Validerar alla fält när användaren klickar på Skicka */
sendButton.addEventListener("click", () => {
    const nameOk = validateName()
    const phoneOk = validatePhone()
    const emailOk = validateEmail()
    const messageOk = validateMessage()

    if (nameOk && phoneOk && emailOk && messageOk) {
        showValidation("sendResult", "Allt ser bra ut! (Formuläret skickas inte i den här versionen)", true)
    } else {
        showValidation("sendResult", "Kontrollera fälten ovan", false)
    }
});
