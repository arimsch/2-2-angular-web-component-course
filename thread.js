let thread2WebWRef = null;
let nestedMessageHandler = null;

const closeThread2WebW = () => {
    if (thread2WebWRef) {
        if (nestedMessageHandler) {
            thread2WebWRef.removeEventListener('message', nestedMessageHandler);
            nestedMessageHandler = null;
        }
        thread2WebWRef.terminate();
        thread2WebWRef = null;
    }
}

self.addEventListener('message', evt => {
    if (typeof Worker !== 'undefined' && !thread2WebWRef) {
        thread2WebWRef = new Worker("./thread2.js");
        nestedMessageHandler = (nestedEvt) => {
            self.postMessage(nestedEvt.data);
            closeThread2WebW();
        };
        thread2WebWRef.addEventListener('message', nestedMessageHandler);
        thread2WebWRef.postMessage(evt.data);
    }
});