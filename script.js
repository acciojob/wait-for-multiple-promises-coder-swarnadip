

function createPromise() {

   
    let time = Math.floor(Math.random() * 3) + 1;

    return new Promise(function(resolve, reject) {

        setTimeout(function() {
            resolve(time);
        }, time * 1000);

    });
}



let startTime = Date.now();




let promise1 = createPromise();
let promise2 = createPromise();
let promise3 = createPromise();

Promise.all([promise1, promise2, promise3])

    .then(function(results) {

       
        let endTime = Date.now();

        let totalTime = (endTime - startTime) / 1000;

        let output = document.getElementById("output");
		
        output.innerHTML = "";

		for(let i=0; i<results.length; i++){
			 let row = document.createElement("tr");
			 let time = results[i];

            row.innerHTML = `
                <td>Promise ${i + 1}</td>
                <td>${time.toFixed(3)}</td>
            `;
			
			output.appendChild(row);
			
		}
    
      


        // Step 9: Display Total time
        let totalRow = document.createElement("tr");

        totalRow.innerHTML = `
            <td><strong>Total</strong></td>
            <td><strong>${totalTime.toFixed(3)}</strong></td>
        `;

        output.appendChild(totalRow);

    });
