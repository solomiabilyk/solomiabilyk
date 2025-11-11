// 1️⃣ Підрахунок голосних
    function countVowels() {
      const str = document.getElementById('vowelsInput').value.toLowerCase();
      const vowels = 'aeiouуеіаои';
      let count = 0;
      for (let char of str) if (vowels.includes(char)) count++;
      document.getElementById('vowelsResult').innerText = `Голосних: ${count}`;
    }

    // 2️⃣ Друге за величиною число
    function secondLargest() {
      const input = document.getElementById('secondInput').value.split(',').map(Number);
      const unique = [...new Set(input)].sort((a, b) => b - a);
      document.getElementById('secondResult').innerText = `Друге за величиною: ${unique[1] ?? 'немає'}`;
    }

    // 3️⃣ Перевірка анаграм
    function isAnagram() {
      const str1 = document.getElementById('anagram1').value;
      const str2 = document.getElementById('anagram2').value;
      const format = s => s.toLowerCase().split('').sort().join('');
      const result = format(str1) === format(str2);
      document.getElementById('anagramResult').innerText = result ? '✅ Це анаграма' : '❌ Не анаграма';
    }

    // 4️⃣ Two Sum
    function twoSum() {
      const arr = document.getElementById('arrayInput').value.split(',').map(Number);
      const target = parseInt(document.getElementById('targetInput').value);
      const map = new Map();
      for (let i = 0; i < arr.length; i++) {
        const complement = target - arr[i];
        if (map.has(complement)) {
          document.getElementById('twoSumResult').innerText = `Індекси: [${map.get(complement)}, ${i}]`;
          return;
        }
        map.set(arr[i], i);
      }
      document.getElementById('twoSumResult').innerText = '❌ Пари не знайдено';
    }

    // 5️⃣ Паліндром
    function isPalindrome() {
      const str = document.getElementById('palindromeInput').value.toLowerCase().replace(/[^a-z0-9]/g, '');
      const result = str === str.split('').reverse().join('');
      document.getElementById('palindromeResult').innerText = result ? '✅ Це паліндром' : '❌ Не паліндром';
    }

    // 6️⃣ Римські цифри
    function convertToRoman() {
      const num = parseInt(document.getElementById('romanInput').value);
      if (isNaN(num) || num <= 0) {
        document.getElementById('romanResult').innerText = "Будь ласка, введи додатне число";
        return;
      }
      const romanMap = [
        [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
        [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
        [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']
      ];
      let result = '';
      let n = num;
      for (let [value, symbol] of romanMap) {
        while (n >= value) {
          result += symbol;
          n -= value;
        }
      }
      document.getElementById('romanResult').innerText = `${num} = ${result}`;
    }