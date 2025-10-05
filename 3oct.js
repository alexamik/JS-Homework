//1
function number_of_chars(string) {
    return string.length;
}

//2
function to_upper_case(str) {
    let result = "";
    for (let i = 0; i < str.length; i++) {
        let code = str.charCodeAt(i);
        if (code >= 97 && code <= 122) {
            result += String.fromCharCode(code - 32);
        } else {
            result += str[i];
        }
    }
    return result;
}

//3
function sum_of_two(num1, num2) {
    return num1+num2;
}

//4
function reverse_string(str) {
    const size = str.length;
    let res = "";
    for (let i = size - 1; i >= 0; --i) {
        res += str[i];
    }
    return res;
}

//5
function merge_arrays(arr1, arr2) {
    let merged_array = [];
    let size1 = arr1.length;
    let size2 = arr2.length;
    for (let i = 0; i < size1; ++i) {
        merged_array.push(arr1[i]);
    }
    for (let i = 0; i < size2; ++i) {
        merged_array.push(arr2[i]);
    }
    return merged_array;
}

//6 & 9
function contains_substring(str, substr) {
    return str.indexOf(substr) !== -1;
}

function contains_substring(str, substr) {
    const size_str = str.length;
    const size_substr = substr.length;

    for (let i = 0; i <= size_str - size_substr; ++i) {
        let j = 0;
        for (; j < size_substr; ++j) {
            if (str[i + j] !== substr[j]) {
                break;
            }
        }
        if (j === size_substr) {
            return true;
        }
    }
    return false;
}

//7
function find_index(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }
    return -1;
}

//8 & 10
function sum_of_elements(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}

//11
function odd_or_even(number) {
    if (number % 2 == 0) return "even"
    else return "odd"
}