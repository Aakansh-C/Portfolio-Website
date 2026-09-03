/*
 Chat bot Component Skeleton
  Import the client end information using next.js 
    - Reach Hooks, useState, useRef, useEffect
  
  Use Lucide-react for Icons
  - UI Icons: Send, Bot, User (lucide-react)


  
  Create a function ChatBot()
    - Should handled current state and references 
    - Connect, fetch and send to backed API from "THE-KRAKEN"
    - Set welcome message and handle user input
    - Handle loading state and error handling --> No API connection, inappropriate questions, etc.
    - Scroll to bottom of chat history on new message
    - Makes sure it auto scrolls to bottom
    - Set chatbot role

    - Create messages state for history
    - Handle stored memory onwebpage reload and submissions



    Form Submission & API Handling
    HandleSubmit
     - Prevent default form reload
     - Guard clause: return early if empty input or currently loading
     - Append user message to state, clear input field, set loading to true
     - Try:
       - POST user question to back endpoint (API)
       - Check response status and parse JSON
       - Append returned response to messages state
     - Catch:
       - Append fallback error message to messages state
     - Finally:
       - Set loading to false



    Create the Actual Chatbot component
      Small Curved Rectangular box
      Top label with current model being used
      Input box for chat
      Scrolling chat history
      Sample entries

    Outer Container: Centered responsive card with glassmorphism styling
    <div>
      {---------------------------------- }
      { A. Header                          }
      { ---------------------------------- }
      { - Left: Bot icon, title with model }

      { ---------------------------------- }
      { B. Message History Area            }
      { ---------------------------------- }
      { - Scrollable message feed container }
      { - Map through messages: }
      { - Load bot }
      { - Load user side) }

      { ---------------------------------- }
      { C. Suggested Prompts               }
      { ---------------------------------- }
      { - Horizontal list/flex-wrap of clickable sample question pill styling}
      { - sample queston OnClick auto-pastes into input box}

      { ---------------------------------- }
      { D. Input Form                      }
      { ---------------------------------- }
      { - Form tag bound to handleSubmit }
      { - Controlled text input bound to `input` state}
      { - Submit button with Send icon (disabled when input is empty or loading) }
    </div>


*/
