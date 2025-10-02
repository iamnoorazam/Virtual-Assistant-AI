  
    let btn = document.querySelector("#btn");
    let content = document.querySelector("#content");
    let voiceGif = document.querySelector("#voice"); // Reference to the GIF

    function speak(text){
        // 1. Show GIF while speaking
        voiceGif.style.display = "block";

        let text_speak = new SpeechSynthesisUtterance(text);
        text_speak.rate = .8;
        text_speak.pitch = 1;
        text_speak.volume = 1;
        text_speak.lang="en-GB";

        // 2. IMPORTANT: Hide GIF and restart recognition when speaking is finished
        text_speak.onend = function(event) {
            voiceGif.style.display = "none";
            
            // This is the core fix for continuous listening
            // Only restart if the assistant is not currently speaking again (to prevent overlap)
            if (window.speechSynthesis.speaking === false) { 
                recognition.start();
            }
        };

        window.speechSynthesis.speak(text_speak);
    }

    function wishMe(){
        let day = new Date();
        let hours = day.getHours();
        let greeting;
        if(hours>=0 && hours<12){
            greeting = "Good Morning Sir";
        }else if(hours>=12 && hours<16){
            greeting = "Good afternoon sir";
        }else{
            greeting = "Good evening sir";
        }
        speak(greeting);
    }
    
    // Set up Speech Recognition
    let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition = new SpeechRecognition();
    recognition.interimResults = false; 
    recognition.maxAlternatives = 1; 
    recognition.continuous = false; // We control the restart manually

    // Event when recognition starts listening
    recognition.onstart = () => {
        content.innerText = "Listening...";
        btn.disabled = true;
    };

    // Event when recognition stops (either due to speech or error)
    recognition.onend = () => {
        // Only reset the button text if the assistant isn't currently speaking (and will restart)
        if (window.speechSynthesis.speaking === false) {
             content.innerText = "Click here to talk to me";
             btn.disabled = false;
        }
    };

    // Event when speech is recognized
    recognition.onresult = (event) => {
        let currentIndex = event.resultIndex;
        // Convert to lowercase and trim for easier command comparison
        let transcript = event.results[currentIndex][0].transcript.toLowerCase().trim();

        // Update button text with what the user said
        content.innerText = transcript;
        
        // Process the command
        takeCommand(transcript);
    };

    function takeCommand(message){
        // Check for specific commands
        if(message.includes("hello") || message.includes("Hii")){
            speak("I am shifra what can i help you ?")
        }else if(message.includes("who are you")){
            speak("i am virtual assistant,created by Noor")
        }else if(message.includes("open youtube")){
            speak("opening youtube....")
            window.open("https://www.youtube.com/")
        }
        else if(message.includes("open google")){
            speak("opening google....")
            window.open("https://www.google.com/?zx=1759388127393&no_sw_cr=1")
        }
          else if(message.includes("open facebook")){
            speak("opening facebook....")
            window.open("https://www.facebook.com/")
        }else if(message.includes("time")){
            let time = new Date().toLocaleString(undefined,{hour:"numeric",minute:"numeric"})
            speak(time)
        }else if(message.includes("date")){
            let date= new Date().toLocaleString(undefined,{day:"numeric",month:"numeric"})
            speak(date)
        }else{
            let finalText = "this is what i found on internet regarding " + message.replace("shipra","") || message.replace("shifra","")
            speak(finalText)
            window.open(`https://www.google.com/search?q=${message.replace("shipra","")}`,"_blank")
        }
        
     }

    // Manual start when the button is clicked (the first time)
    btn.addEventListener("click", () => {
       // Stop any ongoing speech before starting recognition
       window.speechSynthesis.cancel();
       recognition.start();
    });

    // Run the greeting function when the page loads
    window.addEventListener('load', () => { 
        // The wishMe function calls speak(), which in turn calls recognition.start() 
        // after the greeting is done, making it ready to listen!
        wishMe();
    });