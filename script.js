     // DEEP EQUALS FUNCTION

        function deepEquals(value1, value2) {

            // Step 1: Check strict equality

            if (value1 === value2) {
                return true;
            }


            // Step 2: Handle NaN

            if (
                Number.isNaN(value1) &&
                Number.isNaN(value2)
            ) {
                return true;
            }


            // Step 3: Check different data types

            if (typeof value1 !== typeof value2) {
                return false;
            }


            // Step 4: Handle null

            if (value1 === null || value2 === null) {
                return false;
            }


            // Step 5: Check whether both values are arrays

            if (
                Array.isArray(value1) &&
                Array.isArray(value2)
            ) {

                // Compare array lengths

                if (value1.length !== value2.length) {
                    return false;
                }


                // Compare array elements recursively

                for (let i = 0; i < value1.length; i++) {

                    if (
                        !deepEquals(value1[i], value2[i])
                    ) {
                        return false;
                    }

                }

                return true;

            }


            // Step 6: Array and object are not equal

            if (
                Array.isArray(value1) ||
                Array.isArray(value2)
            ) {
                return false;
            }


            // Step 7: Compare objects

            if (
                typeof value1 === "object" &&
                typeof value2 === "object"
            ) {

                // Get object keys

                const keys1 = Object.keys(value1);

                const keys2 = Object.keys(value2);


                // Compare number of keys

                if (keys1.length !== keys2.length) {
                    return false;
                }


                // Compare keys and values

                for (let key of keys1) {

                    // Check whether key exists

                    if (!Object.hasOwn(value2, key)) {
                        return false;
                    }


                    // Compare object values recursively

                    if (
                        !deepEquals(
                            value1[key],
                            value2[key]
                        )
                    ) {
                        return false;
                    }

                }

                return true;

            }


            // Step 8: Values are not equal

            return false;

        }



        // COMPARE VALUES FUNCTION

        function compareValues() {

            let input1 = document.getElementById("value1").value;

            let input2 = document.getElementById("value2").value;

            let result = document.getElementById("result");


            try {

                // Convert input strings into JavaScript values

                let value1 = JSON.parse(input1);

                let value2 = JSON.parse(input2);


                // Call deepEquals function

                let answer = deepEquals(value1, value2);


                // Display result

                if (answer) {

                    result.innerHTML = "TRUE - Both values are deeply equal.";

                    result.className = "result success";

                }

                else {

                    result.innerHTML = "FALSE - Both values are not deeply equal.";

                    result.className = "result failure";

                }

            }

            catch (error) {

                result.innerHTML = "Invalid JSON input. Please enter valid values.";

                result.className = "result error";

            }

        }