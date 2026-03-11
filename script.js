function onLoad() {
    let i = 0;
    while ( i < 1 ) { 
        var reply = prompt("Are you wearing your school ID? (yes/no)");
        reply = reply.toLowerCase();
        if (reply == "yes") {
            greeting.innerHTML = "Welcome to the event!";
            i++;
        } else if (reply == "no") {
            greeting.innerHTML = "Please show your ID.";
            i++;
        } else {
            alert("Invalid input. Please answer with 'yes' or 'no'.");
        }
    } 
    
    let o = 0;
    while ( o < 1 ) {
        var reply2 = prompt("Are you a student? (yes/no)");
        reply2 = reply2.toLowerCase();
        var student = false;
        if (reply2 == "yes") {
            student = true;
            fare.innerHTML = "You get a discounted fare!";
            o++;
        } else if (reply2 == "no") {
            let p = 0;
            while ( p < 1 ) {
                reply2 = prompt("Are you a senior citizen? (yes/no)");
                reply2 = reply2.toLowerCase();
                if (reply2 == "yes") {
                    fare.innerHTML = "You get a discounted fare!";
                    p++;
                } else if (reply2 == "no") {
                    fare.innerHTML = "Pay the regular fare.";
                    p++;
                } else {
                alert("Invalid input. Please answer with 'yes' or 'no'.");
                }
            } o++;
        } else {
            alert("Invalid input. Please answer with 'yes' or 'no'.");
        }
    } //WHTA HWAT HWAHT WAHAT WHAT !!!! I FORGOT TO USE THE || OPERATIO r !!! maam but if you think about it mines better without the || operator
    
    if (student == true) {
        let u = 0;
        while ( u < 1 ) {
            var reply3 = prompt("What is your quiz score?");
            reply3 = Number(reply3);
            if (isNaN(reply3)) {
                alert("Now that ain't a score...");
            } else if (reply3 < 0 || reply3 > 100) {
                alert("No lying pleaseee!");
            } else {
                u++;
            }
        }
        reply3 = Number(reply3);
        if (reply3 >= 90) {
            score.innerHTML = "Excellent! Nice score!";
        } else if (reply3 >= 75 && reply3 < 90) {
            score.innerHTML = "Good job! Keep it up!";
        } else if (reply3 >=60 && reply3 < 75) {
            score.innerHTML = "Well, you passed. YAY!";
        } else {
            score.innerHTML = "Review often? No? Yeah I guessed so, okay.";
        }
    } 
    
    alert("Also we have a data promo :)")
    let y = 0;
    while ( y < 1 ) {
        var reply4 = prompt("Would you be interested in these? (yes/no)")
        reply4 = reply4.toLowerCase();
        if ( reply4 == "no" ) {
            alert("Okay man.")
            y++;
        } else if ( reply4 == "yes" ) {
            let t = 0;
            while ( t < 1) {
                var reply5 = prompt("Promos:\nA. 1GB for 1 day\nB. 5GB for 7 days\nC. 10GB for 30 days");
                reply5 = reply5.toUpperCase();
                switch(reply5) {
                    case "A":
                        data.innerHTML = "You chose 1GB for 1 day!";
                        t++;
                        break;
                    case "B":
                        data.innerHTML = "You chose 5GB for 7 days!";
                        t++;
                        break;
                    case "C":
                        data.innerHTML = "You chose 10GB for 30 days!";
                        t++;
                        break;
                    default:
                        alert("Now that ain't a choice..")
                        break;
                }
            } y++;
        } else {
            alert("Now that ain't a choice..")
        }
    }

    let r = 0;
    vowelNum = 0;
    while ( r < 1 ) {
        var reply6 = prompt("Whats your name?")
        reply6 = reply6.trim();
        reply6 = reply6.toLowerCase();  
        if (reply6.length == 0 || !isNaN(reply6)) {
            alert("Why are we lying.");
        } else {
            for (let e = 0; e < reply6.length; e++) {
                if (reply6[e] == "a" || reply6[e] == "e" || reply6[e] == "i" || reply6[e] == "o" || reply6[e] == "u") {
                    vowelNum++;
                }
            } vowel.innerHTML = "Your name has " + vowelNum + " vowels!"; 
            r++;
        }
    }
}