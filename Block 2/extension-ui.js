/**
 * Session 12 — Block 2 Track A: Resilient UX (Spinner + Auto-Dismissing Error Toast)
 *
 * TODOs:
 *  1. Complete setSpinner(isVisible) to toggle `spinnerOverlay.hidden = !isVisible`.
 *  2. Complete showToast(message) to show `#error-toast` and auto-hide it after 4000ms.
 *  3. Complete loadResilientFeed(endpoint) using try / catch / finally so:
 *     - setSpinner(true) runs before apiRequest(endpoint)
 *     - showToast(error.message) runs inside catch (error)
 *     - setSpinner(false) ALWAYS runs inside finally { ... }
 */

const spinnerOverlay = document.getElementById("spinner-overlay");
const errorToast = document.getElementById("error-toast");
const cardsGrid = document.getElementById("cards-grid");
const statusText = document.getElementById("status-text");
const btnLoadFeed = document.getElementById("btn-load-feed");
const btnTriggerError = document.getElementById("btn-trigger-error");

let toastTimeoutId = null;

 function setspinner(isVisible){
    spinnerOverlay.hidden=!isVisible;
};
 function showToast(message){
   clearTimeout(toastTimeoutId);
    errorToast.hidden=0;
    errorToast.textContent=message;
   toastTimeoutId= setTimeout(() => {
    errorToast.textContent='';
   errorToast.hidden=1;
  },4000)

 };

  async function loadResilientFeed(endpoint){
    statusText.textContent="loading..."
    try{
       setspinner(true);
      const apirequest= await fetch(endpoint);

    if (!apirequest.ok) {
      throw new Error(`HTTP ${apirequest.status} Endpoint unreachable`);
    }

    const items = await apirequest.json();
    statusText.textContent = `State: SUCCESS (${items.length} items)`;
    console.log(items);
    
    return items;
    }
    catch(error){
        showToast(error.message)
         statusText.textContent = `State: error (${error} )`;
         throw error;
    }
    finally{
        setspinner(false);
    }
 }
