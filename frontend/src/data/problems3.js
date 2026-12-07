export const PROBLEMS_3 = {
  "palindrome-number": {
    id: "palindrome-number",
    title: "Palindrome Number",
    difficulty: "Easy",
    category: "Math",
    description: {
      text: "Given an integer x, return true if x is a palindrome, and false otherwise.",
      notes: ["An integer is a palindrome when it reads the same forward and backward."],
    },
    examples: [
      { input: "x = 121", output: "true" },
      { input: "x = -121", output: "false" },
      { input: "x = 10", output: "false" },
    ],
    constraints: ["-2³¹ ≤ x ≤ 2³¹ - 1"],
    starterCode: {
      javascript: `function isPalindromeNumber(x) {
  // Write your solution here
  
}

// Test cases
console.log(isPalindromeNumber(121)); // Expected: true
console.log(isPalindromeNumber(-121)); // Expected: false
console.log(isPalindromeNumber(10)); // Expected: false`,
      python: `def isPalindromeNumber(x):
    # Write your solution here
    pass

# Test cases
print(isPalindromeNumber(121))  # Expected: True
print(isPalindromeNumber(-121))  # Expected: False
print(isPalindromeNumber(10))  # Expected: False`,
      java: `public class Main {
    public static boolean isPalindromeNumber(int x) {
        // Write your solution here
        
        return false;
    }

    public static void main(String[] args) {
        System.out.println(isPalindromeNumber(121)); // Expected: true
        System.out.println(isPalindromeNumber(-121)); // Expected: false
        System.out.println(isPalindromeNumber(10)); // Expected: false
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

bool isPalindromeNumber(int x) {
    // Write your solution here
    
    return false;
}

int main() {
    cout << boolalpha;
    cout << isPalindromeNumber(121) << endl; // Expected: true
    cout << isPalindromeNumber(-121) << endl; // Expected: false
    cout << isPalindromeNumber(10) << endl; // Expected: false

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "true\nfalse\nfalse",
      python: "True\nFalse\nFalse",
      java: "true\nfalse\nfalse",
      cpp: "true\nfalse\nfalse",
    },
  },

  "roman-to-integer": {
    id: "roman-to-integer",
    title: "Roman to Integer",
    difficulty: "Easy",
    category: "String • Hash Table",
    description: {
      text: "Given a roman numeral, convert it to an integer.",
      notes: ["Roman numerals are represented by seven different symbols: I, V, X, L, C, D and M."],
    },
    examples: [
      { input: 's = "III"', output: "3" },
      { input: 's = "LVIII"', output: "58" },
      { input: 's = "MCMXCIV"', output: "1994" },
    ],
    constraints: ["1 ≤ s.length ≤ 15", "s contains only ('I', 'V', 'X', 'L', 'C', 'D', 'M')"],
    starterCode: {
      javascript: `function romanToInt(s) {
  // Write your solution here
  
}

// Test cases
console.log(romanToInt("III")); // Expected: 3
console.log(romanToInt("LVIII")); // Expected: 58
console.log(romanToInt("MCMXCIV")); // Expected: 1994`,
      python: `def romanToInt(s):
    # Write your solution here
    pass

# Test cases
print(romanToInt("III"))  # Expected: 3
print(romanToInt("LVIII"))  # Expected: 58
print(romanToInt("MCMXCIV"))  # Expected: 1994`,
      java: `public class Main {
    public static int romanToInt(String s) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(romanToInt("III")); // Expected: 3
        System.out.println(romanToInt("LVIII")); // Expected: 58
        System.out.println(romanToInt("MCMXCIV")); // Expected: 1994
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int romanToInt(string s) {
    // Write your solution here
    
    return 0;
}

int main() {
    cout << romanToInt("III") << endl; // Expected: 3
    cout << romanToInt("LVIII") << endl; // Expected: 58
    cout << romanToInt("MCMXCIV") << endl; // Expected: 1994

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "3\n58\n1994",
      python: "3\n58\n1994",
      java: "3\n58\n1994",
      cpp: "3\n58\n1994",
    },
  },

  "longest-common-prefix": {
    id: "longest-common-prefix",
    title: "Longest Common Prefix",
    difficulty: "Easy",
    category: "String",
    description: {
      text: "Write a function to find the longest common prefix string amongst an array of strings.",
      notes: ['If there is no common prefix, return an empty string "".'],
    },
    examples: [
      { input: 'strs = ["flower","flow","flight"]', output: '"fl"' },
      { input: 'strs = ["dog","racecar","car"]', output: '""' },
    ],
    constraints: ["1 ≤ strs.length ≤ 200", "0 ≤ strs[i].length ≤ 200"],
    starterCode: {
      javascript: `function longestCommonPrefix(strs) {
  // Write your solution here
  
}

// Test cases
console.log(longestCommonPrefix(["flower", "flow", "flight"])); // Expected: "fl"
console.log(longestCommonPrefix(["dog", "racecar", "car"])); // Expected: ""`,
      python: `def longestCommonPrefix(strs):
    # Write your solution here
    pass

# Test cases
print(longestCommonPrefix(["flower", "flow", "flight"]))  # Expected: "fl"
print(longestCommonPrefix(["dog", "racecar", "car"]))  # Expected: ""`,
      java: `public class Main {
    public static String longestCommonPrefix(String[] strs) {
        // Write your solution here
        
        return "";
    }

    public static void main(String[] args) {
        System.out.println(longestCommonPrefix(new String[]{"flower", "flow", "flight"})); // Expected: fl
        System.out.println(longestCommonPrefix(new String[]{"dog", "racecar", "car"})); // Expected: ""
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

string longestCommonPrefix(vector<string>& strs) {
    // Write your solution here
    
    return "";
}

int main() {
    vector<string> t1 = {"flower", "flow", "flight"};
    vector<string> t2 = {"dog", "racecar", "car"};

    cout << longestCommonPrefix(t1) << endl; // Expected: fl
    cout << longestCommonPrefix(t2) << endl; // Expected: ""

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "fl\n",
      python: "fl\n",
      java: "fl\n",
      cpp: "fl\n",
    },
  },

  "remove-duplicates-from-sorted-array": {
    id: "remove-duplicates-from-sorted-array",
    title: "Remove Duplicates from Sorted Array",
    difficulty: "Easy",
    category: "Array • Two Pointers",
    description: {
      text: "Given an integer array nums sorted in non-decreasing order, remove the duplicates in-place such that each unique element appears only once.",
      notes: ["Return the number of unique elements in nums."],
    },
    examples: [
      { input: "nums = [1,1,2]", output: "2" },
      { input: "nums = [0,0,1,1,1,2,2,3,3,4]", output: "5" },
    ],
    constraints: ["1 ≤ nums.length ≤ 3 * 10⁴", "-100 ≤ nums[i] ≤ 100", "nums is sorted in non-decreasing order"],
    starterCode: {
      javascript: `function removeDuplicates(nums) {
  // Write your solution here
  
}

// Test cases
console.log(removeDuplicates([1, 1, 2])); // Expected: 2
console.log(removeDuplicates([0, 0, 1, 1, 1, 2, 2, 3, 3, 4])); // Expected: 5`,
      python: `def removeDuplicates(nums):
    # Write your solution here
    pass

# Test cases
print(removeDuplicates([1, 1, 2]))  # Expected: 2
print(removeDuplicates([0, 0, 1, 1, 1, 2, 2, 3, 3, 4]))  # Expected: 5`,
      java: `public class Main {
    public static int removeDuplicates(int[] nums) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(removeDuplicates(new int[]{1, 1, 2})); // Expected: 2
        System.out.println(removeDuplicates(new int[]{0, 0, 1, 1, 1, 2, 2, 3, 3, 4})); // Expected: 5
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int removeDuplicates(vector<int>& nums) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> t1 = {1, 1, 2};
    vector<int> t2 = {0, 0, 1, 1, 1, 2, 2, 3, 3, 4};

    cout << removeDuplicates(t1) << endl; // Expected: 2
    cout << removeDuplicates(t2) << endl; // Expected: 5

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "2\n5",
      python: "2\n5",
      java: "2\n5",
      cpp: "2\n5",
    },
  },

  "remove-element": {
    id: "remove-element",
    title: "Remove Element",
    difficulty: "Easy",
    category: "Array • Two Pointers",
    description: {
      text: "Given an integer array nums and an integer val, remove all occurrences of val in nums in-place.",
      notes: ["Return the number of elements in nums which are not equal to val."],
    },
    examples: [
      { input: "nums = [3,2,2,3], val = 3", output: "2" },
      { input: "nums = [0,1,2,2,3,0,4,2], val = 2", output: "5" },
    ],
    constraints: ["0 ≤ nums.length ≤ 100", "0 ≤ nums[i] ≤ 50", "0 ≤ val ≤ 100"],
    starterCode: {
      javascript: `function removeElement(nums, val) {
  // Write your solution here
  
}

// Test cases
console.log(removeElement([3, 2, 2, 3], 3)); // Expected: 2
console.log(removeElement([0, 1, 2, 2, 3, 0, 4, 2], 2)); // Expected: 5`,
      python: `def removeElement(nums, val):
    # Write your solution here
    pass

# Test cases
print(removeElement([3, 2, 2, 3], 3))  # Expected: 2
print(removeElement([0, 1, 2, 2, 3, 0, 4, 2], 2))  # Expected: 5`,
      java: `public class Main {
    public static int removeElement(int[] nums, int val) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(removeElement(new int[]{3, 2, 2, 3}, 3)); // Expected: 2
        System.out.println(removeElement(new int[]{0, 1, 2, 2, 3, 0, 4, 2}, 2)); // Expected: 5
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int removeElement(vector<int>& nums, int val) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> t1 = {3, 2, 2, 3};
    vector<int> t2 = {0, 1, 2, 2, 3, 0, 4, 2};

    cout << removeElement(t1, 3) << endl; // Expected: 2
    cout << removeElement(t2, 2) << endl; // Expected: 5

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "2\n5",
      python: "2\n5",
      java: "2\n5",
      cpp: "2\n5",
    },
  },

  "search-insert-position": {
    id: "search-insert-position",
    title: "Search Insert Position",
    difficulty: "Easy",
    category: "Array • Binary Search",
    description: {
      text: "Given a sorted array of distinct integers and a target value, return the index if the target is found. If not, return the index where it would be if it were inserted in order.",
      notes: ["You must write an algorithm with O(log n) runtime complexity."],
    },
    examples: [
      { input: "nums = [1,3,5,6], target = 5", output: "2" },
      { input: "nums = [1,3,5,6], target = 2", output: "1" },
      { input: "nums = [1,3,5,6], target = 7", output: "4" },
    ],
    constraints: ["1 ≤ nums.length ≤ 10⁴", "nums contains distinct values sorted in ascending order"],
    starterCode: {
      javascript: `function searchInsert(nums, target) {
  // Write your solution here
  
}

// Test cases
console.log(searchInsert([1, 3, 5, 6], 5)); // Expected: 2
console.log(searchInsert([1, 3, 5, 6], 2)); // Expected: 1
console.log(searchInsert([1, 3, 5, 6], 7)); // Expected: 4`,
      python: `def searchInsert(nums, target):
    # Write your solution here
    pass

# Test cases
print(searchInsert([1, 3, 5, 6], 5))  # Expected: 2
print(searchInsert([1, 3, 5, 6], 2))  # Expected: 1
print(searchInsert([1, 3, 5, 6], 7))  # Expected: 4`,
      java: `public class Main {
    public static int searchInsert(int[] nums, int target) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(searchInsert(new int[]{1, 3, 5, 6}, 5)); // Expected: 2
        System.out.println(searchInsert(new int[]{1, 3, 5, 6}, 2)); // Expected: 1
        System.out.println(searchInsert(new int[]{1, 3, 5, 6}, 7)); // Expected: 4
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int searchInsert(vector<int>& nums, int target) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> t = {1, 3, 5, 6};

    cout << searchInsert(t, 5) << endl; // Expected: 2
    cout << searchInsert(t, 2) << endl; // Expected: 1
    cout << searchInsert(t, 7) << endl; // Expected: 4

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "2\n1\n4",
      python: "2\n1\n4",
      java: "2\n1\n4",
      cpp: "2\n1\n4",
    },
  },

  "length-of-last-word": {
    id: "length-of-last-word",
    title: "Length of Last Word",
    difficulty: "Easy",
    category: "String",
    description: {
      text: "Given a string s consisting of words and spaces, return the length of the last word in the string.",
      notes: ["A word is a maximal substring consisting of non-space characters only."],
    },
    examples: [
      { input: 's = "Hello World"', output: "5" },
      { input: 's = "   fly me   to   the moon  "', output: "4" },
      { input: 's = "luffy is still joyboy"', output: "6" },
    ],
    constraints: ["1 ≤ s.length ≤ 10⁴", "There will be at least one word in s"],
    starterCode: {
      javascript: `function lengthOfLastWord(s) {
  // Write your solution here
  
}

// Test cases
console.log(lengthOfLastWord("Hello World")); // Expected: 5
console.log(lengthOfLastWord("   fly me   to   the moon  ")); // Expected: 4
console.log(lengthOfLastWord("luffy is still joyboy")); // Expected: 6`,
      python: `def lengthOfLastWord(s):
    # Write your solution here
    pass

# Test cases
print(lengthOfLastWord("Hello World"))  # Expected: 5
print(lengthOfLastWord("   fly me   to   the moon  "))  # Expected: 4
print(lengthOfLastWord("luffy is still joyboy"))  # Expected: 6`,
      java: `public class Main {
    public static int lengthOfLastWord(String s) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(lengthOfLastWord("Hello World")); // Expected: 5
        System.out.println(lengthOfLastWord("   fly me   to   the moon  ")); // Expected: 4
        System.out.println(lengthOfLastWord("luffy is still joyboy")); // Expected: 6
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int lengthOfLastWord(string s) {
    // Write your solution here
    
    return 0;
}

int main() {
    cout << lengthOfLastWord("Hello World") << endl; // Expected: 5
    cout << lengthOfLastWord("   fly me   to   the moon  ") << endl; // Expected: 4
    cout << lengthOfLastWord("luffy is still joyboy") << endl; // Expected: 6

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "5\n4\n6",
      python: "5\n4\n6",
      java: "5\n4\n6",
      cpp: "5\n4\n6",
    },
  },

  "sqrt-x": {
    id: "sqrt-x",
    title: "Sqrt(x)",
    difficulty: "Easy",
    category: "Math • Binary Search",
    description: {
      text: "Given a non-negative integer x, return the square root of x rounded down to the nearest integer.",
      notes: ["The returned integer should be non-negative as well. You must not use any built-in exponent function or operator."],
    },
    examples: [
      { input: "x = 4", output: "2" },
      { input: "x = 8", output: "2" },
      { input: "x = 16", output: "4" },
    ],
    constraints: ["0 ≤ x ≤ 2³¹ - 1"],
    starterCode: {
      javascript: `function mySqrt(x) {
  // Write your solution here
  
}

// Test cases
console.log(mySqrt(4)); // Expected: 2
console.log(mySqrt(8)); // Expected: 2
console.log(mySqrt(16)); // Expected: 4`,
      python: `def mySqrt(x):
    # Write your solution here
    pass

# Test cases
print(mySqrt(4))  # Expected: 2
print(mySqrt(8))  # Expected: 2
print(mySqrt(16))  # Expected: 4`,
      java: `public class Main {
    public static int mySqrt(int x) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(mySqrt(4)); // Expected: 2
        System.out.println(mySqrt(8)); // Expected: 2
        System.out.println(mySqrt(16)); // Expected: 4
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int mySqrt(int x) {
    // Write your solution here
    
    return 0;
}

int main() {
    cout << mySqrt(4) << endl; // Expected: 2
    cout << mySqrt(8) << endl; // Expected: 2
    cout << mySqrt(16) << endl; // Expected: 4

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "2\n2\n4",
      python: "2\n2\n4",
      java: "2\n2\n4",
      cpp: "2\n2\n4",
    },
  },

  "fibonacci-number": {
    id: "fibonacci-number",
    title: "Fibonacci Number",
    difficulty: "Easy",
    category: "Dynamic Programming • Math",
    description: {
      text: "The Fibonacci numbers form a sequence such that each number is the sum of the two preceding ones, starting from 0 and 1. Given n, calculate F(n).",
      notes: [],
    },
    examples: [
      { input: "n = 2", output: "1" },
      { input: "n = 3", output: "2" },
      { input: "n = 4", output: "3" },
      { input: "n = 10", output: "55" },
    ],
    constraints: ["0 ≤ n ≤ 30"],
    starterCode: {
      javascript: `function fib(n) {
  // Write your solution here
  
}

// Test cases
console.log(fib(2)); // Expected: 1
console.log(fib(3)); // Expected: 2
console.log(fib(4)); // Expected: 3
console.log(fib(10)); // Expected: 55`,
      python: `def fib(n):
    # Write your solution here
    pass

# Test cases
print(fib(2))  # Expected: 1
print(fib(3))  # Expected: 2
print(fib(4))  # Expected: 3
print(fib(10))  # Expected: 55`,
      java: `public class Main {
    public static int fib(int n) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(fib(2)); // Expected: 1
        System.out.println(fib(3)); // Expected: 2
        System.out.println(fib(4)); // Expected: 3
        System.out.println(fib(10)); // Expected: 55
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int fib(int n) {
    // Write your solution here
    
    return 0;
}

int main() {
    cout << fib(2) << endl; // Expected: 1
    cout << fib(3) << endl; // Expected: 2
    cout << fib(4) << endl; // Expected: 3
    cout << fib(10) << endl; // Expected: 55

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "1\n2\n3\n55",
      python: "1\n2\n3\n55",
      java: "1\n2\n3\n55",
      cpp: "1\n2\n3\n55",
    },
  },

  "min-cost-climbing-stairs": {
    id: "min-cost-climbing-stairs",
    title: "Min Cost Climbing Stairs",
    difficulty: "Easy",
    category: "Dynamic Programming",
    description: {
      text: "You are given an integer array cost where cost[i] is the cost of ith step on a staircase. Once you pay the cost, you can either climb one or two steps.",
      notes: [
        "You can either start from the step with index 0, or the step with index 1.",
        "Return the minimum cost to reach the top of the floor.",
      ],
    },
    examples: [
      { input: "cost = [10,15,20]", output: "15" },
      { input: "cost = [1,100,1,1,1,100,1,1,100,1]", output: "6" },
    ],
    constraints: ["2 ≤ cost.length ≤ 1000", "0 ≤ cost[i] ≤ 999"],
    starterCode: {
      javascript: `function minCostClimbingStairs(cost) {
  // Write your solution here
  
}

// Test cases
console.log(minCostClimbingStairs([10, 15, 20])); // Expected: 15
console.log(minCostClimbingStairs([1, 100, 1, 1, 1, 100, 1, 1, 100, 1])); // Expected: 6`,
      python: `def minCostClimbingStairs(cost):
    # Write your solution here
    pass

# Test cases
print(minCostClimbingStairs([10, 15, 20]))  # Expected: 15
print(minCostClimbingStairs([1, 100, 1, 1, 1, 100, 1, 1, 100, 1]))  # Expected: 6`,
      java: `public class Main {
    public static int minCostClimbingStairs(int[] cost) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(minCostClimbingStairs(new int[]{10, 15, 20})); // Expected: 15
        System.out.println(minCostClimbingStairs(new int[]{1, 100, 1, 1, 1, 100, 1, 1, 100, 1})); // Expected: 6
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int minCostClimbingStairs(vector<int>& cost) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> t1 = {10, 15, 20};
    vector<int> t2 = {1, 100, 1, 1, 1, 100, 1, 1, 100, 1};

    cout << minCostClimbingStairs(t1) << endl; // Expected: 15
    cout << minCostClimbingStairs(t2) << endl; // Expected: 6

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "15\n6",
      python: "15\n6",
      java: "15\n6",
      cpp: "15\n6",
    },
  },

  "squares-of-a-sorted-array": {
    id: "squares-of-a-sorted-array",
    title: "Squares of a Sorted Array",
    difficulty: "Easy",
    category: "Array • Two Pointers",
    description: {
      text: "Given an integer array nums sorted in non-decreasing order, return an array of the squares of each number sorted in non-decreasing order.",
      notes: [],
    },
    examples: [
      { input: "nums = [-4,-1,0,3,10]", output: "[0,1,9,16,100]" },
      { input: "nums = [-7,-3,2,3,11]", output: "[4,9,9,49,121]" },
    ],
    constraints: ["1 ≤ nums.length ≤ 10⁴", "-10⁴ ≤ nums[i] ≤ 10⁴", "nums is sorted in non-decreasing order"],
    starterCode: {
      javascript: `function sortedSquares(nums) {
  // Write your solution here
  
}

// Test cases
console.log(sortedSquares([-4, -1, 0, 3, 10])); // Expected: [0, 1, 9, 16, 100]
console.log(sortedSquares([-7, -3, 2, 3, 11])); // Expected: [4, 9, 9, 49, 121]`,
      python: `def sortedSquares(nums):
    # Write your solution here
    pass

# Test cases
print(sortedSquares([-4, -1, 0, 3, 10]))  # Expected: [0, 1, 9, 16, 100]
print(sortedSquares([-7, -3, 2, 3, 11]))  # Expected: [4, 9, 9, 49, 121]`,
      java: `import java.util.*;

public class Main {
    public static int[] sortedSquares(int[] nums) {
        // Write your solution here
        
        return new int[0];
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(sortedSquares(new int[]{-4, -1, 0, 3, 10})));
        System.out.println(Arrays.toString(sortedSquares(new int[]{-7, -3, 2, 3, 11})));
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

vector<int> sortedSquares(vector<int>& nums) {
    // Write your solution here
    
    return {};
}

void printVector(const vector<int>& v) {
    cout << "[";
    for (int i = 0; i < v.size(); i++) {
        cout << v[i];
        if (i + 1 < v.size()) cout << ", ";
    }
    cout << "]";
}

int main() {
    vector<int> t1 = {-4, -1, 0, 3, 10};
    vector<int> t2 = {-7, -3, 2, 3, 11};

    printVector(sortedSquares(t1));
    cout << endl;
    printVector(sortedSquares(t2));

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "[0,1,9,16,100]\n[4,9,9,49,121]",
      python: "[0, 1, 9, 16, 100]\n[4, 9, 9, 49, 121]",
      java: "[0, 1, 9, 16, 100]\n[4, 9, 9, 49, 121]",
      cpp: "[0, 1, 9, 16, 100]\n[4, 9, 9, 49, 121]",
    },
  },

  "is-subsequence": {
    id: "is-subsequence",
    title: "Is Subsequence",
    difficulty: "Easy",
    category: "String • Two Pointers",
    description: {
      text: "Given two strings s and t, return true if s is a subsequence of t, or false otherwise.",
      notes: ["A subsequence of a string is a new string formed from the original string by deleting some (can be none) of the characters without disturbing the relative positions of the remaining characters."],
    },
    examples: [
      { input: 's = "abc", t = "ahbgdc"', output: "true" },
      { input: 's = "axc", t = "ahbgdc"', output: "false" },
    ],
    constraints: ["0 ≤ s.length ≤ 100", "0 ≤ t.length ≤ 10⁴"],
    starterCode: {
      javascript: `function isSubsequence(s, t) {
  // Write your solution here
  
}

// Test cases
console.log(isSubsequence("abc", "ahbgdc")); // Expected: true
console.log(isSubsequence("axc", "ahbgdc")); // Expected: false`,
      python: `def isSubsequence(s, t):
    # Write your solution here
    pass

# Test cases
print(isSubsequence("abc", "ahbgdc"))  # Expected: True
print(isSubsequence("axc", "ahbgdc"))  # Expected: False`,
      java: `public class Main {
    public static boolean isSubsequence(String s, String t) {
        // Write your solution here
        
        return false;
    }

    public static void main(String[] args) {
        System.out.println(isSubsequence("abc", "ahbgdc")); // Expected: true
        System.out.println(isSubsequence("axc", "ahbgdc")); // Expected: false
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

bool isSubsequence(string s, string t) {
    // Write your solution here
    
    return false;
}

int main() {
    cout << boolalpha;
    cout << isSubsequence("abc", "ahbgdc") << endl; // Expected: true
    cout << isSubsequence("axc", "ahbgdc") << endl; // Expected: false

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "true\nfalse",
      python: "True\nFalse",
      java: "true\nfalse",
      cpp: "true\nfalse",
    },
  },

  "ransom-note": {
    id: "ransom-note",
    title: "Ransom Note",
    difficulty: "Easy",
    category: "String • Hash Table",
    description: {
      text: "Given two strings ransomNote and magazine, return true if ransomNote can be constructed by using the letters from magazine and false otherwise.",
      notes: ["Each letter in magazine can only be used once in ransomNote."],
    },
    examples: [
      { input: 'ransomNote = "a", magazine = "b"', output: "false" },
      { input: 'ransomNote = "aa", magazine = "ab"', output: "false" },
      { input: 'ransomNote = "aa", magazine = "aab"', output: "true" },
    ],
    constraints: ["1 ≤ ransomNote.length, magazine.length ≤ 10⁵"],
    starterCode: {
      javascript: `function canConstruct(ransomNote, magazine) {
  // Write your solution here
  
}

// Test cases
console.log(canConstruct("a", "b")); // Expected: false
console.log(canConstruct("aa", "ab")); // Expected: false
console.log(canConstruct("aa", "aab")); // Expected: true`,
      python: `def canConstruct(ransomNote, magazine):
    # Write your solution here
    pass

# Test cases
print(canConstruct("a", "b"))  # Expected: False
print(canConstruct("aa", "ab"))  # Expected: False
print(canConstruct("aa", "aab"))  # Expected: True`,
      java: `public class Main {
    public static boolean canConstruct(String ransomNote, String magazine) {
        // Write your solution here
        
        return false;
    }

    public static void main(String[] args) {
        System.out.println(canConstruct("a", "b")); // Expected: false
        System.out.println(canConstruct("aa", "ab")); // Expected: false
        System.out.println(canConstruct("aa", "aab")); // Expected: true
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

bool canConstruct(string ransomNote, string magazine) {
    // Write your solution here
    
    return false;
}

int main() {
    cout << boolalpha;
    cout << canConstruct("a", "b") << endl; // Expected: false
    cout << canConstruct("aa", "ab") << endl; // Expected: false
    cout << canConstruct("aa", "aab") << endl; // Expected: true

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "false\nfalse\ntrue",
      python: "False\nFalse\nTrue",
      java: "false\nfalse\ntrue",
      cpp: "false\nfalse\ntrue",
    },
  },

  "first-unique-character-in-a-string": {
    id: "first-unique-character-in-a-string",
    title: "First Unique Character in a String",
    difficulty: "Easy",
    category: "String • Hash Table",
    description: {
      text: "Given a string s, find the first non-repeating character in it and return its index. If it does not exist, return -1.",
      notes: [],
    },
    examples: [
      { input: 's = "leetcode"', output: "0" },
      { input: 's = "loveleetcode"', output: "2" },
      { input: 's = "aabb"', output: "-1" },
    ],
    constraints: ["1 ≤ s.length ≤ 10⁵", "s consists of only lowercase English letters"],
    starterCode: {
      javascript: `function firstUniqChar(s) {
  // Write your solution here
  
}

// Test cases
console.log(firstUniqChar("leetcode")); // Expected: 0
console.log(firstUniqChar("loveleetcode")); // Expected: 2
console.log(firstUniqChar("aabb")); // Expected: -1`,
      python: `def firstUniqChar(s):
    # Write your solution here
    pass

# Test cases
print(firstUniqChar("leetcode"))  # Expected: 0
print(firstUniqChar("loveleetcode"))  # Expected: 2
print(firstUniqChar("aabb"))  # Expected: -1`,
      java: `public class Main {
    public static int firstUniqChar(String s) {
        // Write your solution here
        
        return -1;
    }

    public static void main(String[] args) {
        System.out.println(firstUniqChar("leetcode")); // Expected: 0
        System.out.println(firstUniqChar("loveleetcode")); // Expected: 2
        System.out.println(firstUniqChar("aabb")); // Expected: -1
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int firstUniqChar(string s) {
    // Write your solution here
    
    return -1;
}

int main() {
    cout << firstUniqChar("leetcode") << endl; // Expected: 0
    cout << firstUniqChar("loveleetcode") << endl; // Expected: 2
    cout << firstUniqChar("aabb") << endl; // Expected: -1

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "0\n2\n-1",
      python: "0\n2\n-1",
      java: "0\n2\n-1",
      cpp: "0\n2\n-1",
    },
  },

  "number-of-1-bits": {
    id: "number-of-1-bits",
    title: "Number of 1 Bits",
    difficulty: "Easy",
    category: "Bit Manipulation",
    description: {
      text: "Given a positive integer n, write a function that returns the number of set bits in its binary representation (also known as the Hamming weight).",
      notes: [],
    },
    examples: [
      { input: "n = 11", output: "3", explanation: "Binary 1011 has three set bits." },
      { input: "n = 128", output: "1" },
      { input: "n = 2147483645", output: "30" },
    ],
    constraints: ["1 ≤ n ≤ 2³¹ - 1"],
    starterCode: {
      javascript: `function hammingWeight(n) {
  // Write your solution here
  
}

// Test cases
console.log(hammingWeight(11)); // Expected: 3
console.log(hammingWeight(128)); // Expected: 1
console.log(hammingWeight(2147483645)); // Expected: 30`,
      python: `def hammingWeight(n):
    # Write your solution here
    pass

# Test cases
print(hammingWeight(11))  # Expected: 3
print(hammingWeight(128))  # Expected: 1
print(hammingWeight(2147483645))  # Expected: 30`,
      java: `public class Main {
    public static int hammingWeight(int n) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(hammingWeight(11)); // Expected: 3
        System.out.println(hammingWeight(128)); // Expected: 1
        System.out.println(hammingWeight(2147483645)); // Expected: 30
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int hammingWeight(int n) {
    // Write your solution here
    
    return 0;
}

int main() {
    cout << hammingWeight(11) << endl; // Expected: 3
    cout << hammingWeight(128) << endl; // Expected: 1
    cout << hammingWeight(2147483645) << endl; // Expected: 30

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "3\n1\n30",
      python: "3\n1\n30",
      java: "3\n1\n30",
      cpp: "3\n1\n30",
    },
  },

  "maximum-product-subarray": {
    id: "maximum-product-subarray",
    title: "Maximum Product Subarray",
    difficulty: "Medium",
    category: "Array • Dynamic Programming",
    description: {
      text: "Given an integer array nums, find a subarray that has the largest product, and return the product.",
      notes: ["The test cases are generated so that the answer will fit in a 32-bit integer."],
    },
    examples: [
      { input: "nums = [2,3,-2,4]", output: "6" },
      { input: "nums = [-2,0,-1]", output: "0" },
    ],
    constraints: ["1 ≤ nums.length ≤ 2 * 10⁴", "-10 ≤ nums[i] ≤ 10"],
    starterCode: {
      javascript: `function maxProduct(nums) {
  // Write your solution here
  
}

// Test cases
console.log(maxProduct([2, 3, -2, 4])); // Expected: 6
console.log(maxProduct([-2, 0, -1])); // Expected: 0`,
      python: `def maxProduct(nums):
    # Write your solution here
    pass

# Test cases
print(maxProduct([2, 3, -2, 4]))  # Expected: 6
print(maxProduct([-2, 0, -1]))  # Expected: 0`,
      java: `public class Main {
    public static int maxProduct(int[] nums) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(maxProduct(new int[]{2, 3, -2, 4})); // Expected: 6
        System.out.println(maxProduct(new int[]{-2, 0, -1})); // Expected: 0
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int maxProduct(vector<int>& nums) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> t1 = {2, 3, -2, 4};
    vector<int> t2 = {-2, 0, -1};

    cout << maxProduct(t1) << endl; // Expected: 6
    cout << maxProduct(t2) << endl; // Expected: 0

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "6\n0",
      python: "6\n0",
      java: "6\n0",
      cpp: "6\n0",
    },
  },

  "two-sum-ii-input-array-is-sorted": {
    id: "two-sum-ii-input-array-is-sorted",
    title: "Two Sum II - Input Array Is Sorted",
    difficulty: "Medium",
    category: "Array • Two Pointers",
    description: {
      text: "Given a 1-indexed array of integers numbers that is already sorted in non-decreasing order, find two numbers such that they add up to a specific target number.",
      notes: ["Return the indices of the two numbers (1-indexed) as an integer array [index1, index2] of length 2."],
    },
    examples: [
      { input: "numbers = [2,7,11,15], target = 9", output: "[1,2]" },
      { input: "numbers = [2,3,4], target = 6", output: "[1,3]" },
      { input: "numbers = [-1,0], target = -1", output: "[1,2]" },
    ],
    constraints: ["2 ≤ numbers.length ≤ 3 * 10⁴", "numbers is sorted in non-decreasing order"],
    starterCode: {
      javascript: `function twoSumSorted(numbers, target) {
  // Write your solution here
  
}

// Test cases
console.log(twoSumSorted([2, 7, 11, 15], 9)); // Expected: [1, 2]
console.log(twoSumSorted([2, 3, 4], 6)); // Expected: [1, 3]
console.log(twoSumSorted([-1, 0], -1)); // Expected: [1, 2]`,
      python: `def twoSumSorted(numbers, target):
    # Write your solution here
    pass

# Test cases
print(twoSumSorted([2, 7, 11, 15], 9))  # Expected: [1, 2]
print(twoSumSorted([2, 3, 4], 6))  # Expected: [1, 3]
print(twoSumSorted([-1, 0], -1))  # Expected: [1, 2]`,
      java: `import java.util.*;

public class Main {
    public static int[] twoSumSorted(int[] numbers, int target) {
        // Write your solution here
        
        return new int[0];
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(twoSumSorted(new int[]{2, 7, 11, 15}, 9)));
        System.out.println(Arrays.toString(twoSumSorted(new int[]{2, 3, 4}, 6)));
        System.out.println(Arrays.toString(twoSumSorted(new int[]{-1, 0}, -1)));
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

vector<int> twoSumSorted(vector<int>& numbers, int target) {
    // Write your solution here
    
    return {};
}

void printVector(const vector<int>& v) {
    cout << "[";
    for (int i = 0; i < v.size(); i++) {
        cout << v[i];
        if (i + 1 < v.size()) cout << ", ";
    }
    cout << "]";
}

int main() {
    vector<int> t1 = {2, 7, 11, 15};
    vector<int> t2 = {2, 3, 4};
    vector<int> t3 = {-1, 0};

    printVector(twoSumSorted(t1, 9));
    cout << endl;
    printVector(twoSumSorted(t2, 6));
    cout << endl;
    printVector(twoSumSorted(t3, -1));

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "[1,2]\n[1,3]\n[1,2]",
      python: "[1, 2]\n[1, 3]\n[1, 2]",
      java: "[1, 2]\n[1, 3]\n[1, 2]",
      cpp: "[1, 2]\n[1, 3]\n[1, 2]",
    },
  },

  "sort-colors": {
    id: "sort-colors",
    title: "Sort Colors",
    difficulty: "Medium",
    category: "Array • Two Pointers",
    description: {
      text: "Given an array nums with n objects colored red, white, or blue, sort them in-place so that objects of the same color are adjacent, with the colors in the order red (0), white (1), and blue (2).",
      notes: ["You must solve this problem without using the library's sort function."],
    },
    examples: [
      { input: "nums = [2,0,2,1,1,0]", output: "[0,0,1,1,2,2]" },
      { input: "nums = [2,0,1]", output: "[0,1,2]" },
    ],
    constraints: ["n == nums.length", "1 ≤ n ≤ 300", "nums[i] is either 0, 1, or 2"],
    starterCode: {
      javascript: `function sortColors(nums) {
  // Write your solution here
  
}

// Test cases
let t1 = [2, 0, 2, 1, 1, 0];
sortColors(t1);
console.log(t1); // Expected: [0, 0, 1, 1, 2, 2]

let t2 = [2, 0, 1];
sortColors(t2);
console.log(t2); // Expected: [0, 1, 2]`,
      python: `def sortColors(nums):
    # Write your solution here
    pass

# Test cases
t1 = [2, 0, 2, 1, 1, 0]
sortColors(t1)
print(t1)  # Expected: [0, 0, 1, 1, 2, 2]

t2 = [2, 0, 1]
sortColors(t2)
print(t2)  # Expected: [0, 1, 2]`,
      java: `import java.util.*;

public class Main {
    public static void sortColors(int[] nums) {
        // Write your solution here
        
    }

    public static void main(String[] args) {
        int[] t1 = {2, 0, 2, 1, 1, 0};
        sortColors(t1);
        System.out.println(Arrays.toString(t1));

        int[] t2 = {2, 0, 1};
        sortColors(t2);
        System.out.println(Arrays.toString(t2));
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

void sortColors(vector<int>& nums) {
    // Write your solution here
    
}

void printVector(const vector<int>& v) {
    cout << "[";
    for (int i = 0; i < v.size(); i++) {
        cout << v[i];
        if (i + 1 < v.size()) cout << ", ";
    }
    cout << "]";
}

int main() {
    vector<int> t1 = {2, 0, 2, 1, 1, 0};
    sortColors(t1);
    printVector(t1);
    cout << endl;

    vector<int> t2 = {2, 0, 1};
    sortColors(t2);
    printVector(t2);

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "[0,0,1,1,2,2]\n[0,1,2]",
      python: "[0, 0, 1, 1, 2, 2]\n[0, 1, 2]",
      java: "[0, 0, 1, 1, 2, 2]\n[0, 1, 2]",
      cpp: "[0, 0, 1, 1, 2, 2]\n[0, 1, 2]",
    },
  },

  "subarray-sum-equals-k": {
    id: "subarray-sum-equals-k",
    title: "Subarray Sum Equals K",
    difficulty: "Medium",
    category: "Array • Prefix Sum • Hash Table",
    description: {
      text: "Given an array of integers nums and an integer k, return the total number of subarrays whose sum equals to k.",
      notes: ["A subarray is a contiguous non-empty sequence of elements within an array."],
    },
    examples: [
      { input: "nums = [1,1,1], k = 2", output: "2" },
      { input: "nums = [1,2,3], k = 3", output: "2" },
    ],
    constraints: ["1 ≤ nums.length ≤ 2 * 10⁴", "-1000 ≤ nums[i] ≤ 1000", "-10⁷ ≤ k ≤ 10⁷"],
    starterCode: {
      javascript: `function subarraySum(nums, k) {
  // Write your solution here
  
}

// Test cases
console.log(subarraySum([1, 1, 1], 2)); // Expected: 2
console.log(subarraySum([1, 2, 3], 3)); // Expected: 2`,
      python: `def subarraySum(nums, k):
    # Write your solution here
    pass

# Test cases
print(subarraySum([1, 1, 1], 2))  # Expected: 2
print(subarraySum([1, 2, 3], 3))  # Expected: 2`,
      java: `public class Main {
    public static int subarraySum(int[] nums, int k) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(subarraySum(new int[]{1, 1, 1}, 2)); // Expected: 2
        System.out.println(subarraySum(new int[]{1, 2, 3}, 3)); // Expected: 2
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int subarraySum(vector<int>& nums, int k) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> t1 = {1, 1, 1};
    vector<int> t2 = {1, 2, 3};

    cout << subarraySum(t1, 2) << endl; // Expected: 2
    cout << subarraySum(t2, 3) << endl; // Expected: 2

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "2\n2",
      python: "2\n2",
      java: "2\n2",
      cpp: "2\n2",
    },
  },

  "find-first-and-last-position-of-element-in-sorted-array": {
    id: "find-first-and-last-position-of-element-in-sorted-array",
    title: "Find First and Last Position of Element in Sorted Array",
    difficulty: "Medium",
    category: "Array • Binary Search",
    description: {
      text: "Given an array of integers nums sorted in non-decreasing order, find the starting and ending position of a given target value.",
      notes: [
        "If target is not found in the array, return [-1, -1].",
        "You must write an algorithm with O(log n) runtime complexity.",
      ],
    },
    examples: [
      { input: "nums = [5,7,7,8,8,10], target = 8", output: "[3,4]" },
      { input: "nums = [5,7,7,8,8,10], target = 6", output: "[-1,-1]" },
      { input: "nums = [], target = 0", output: "[-1,-1]" },
    ],
    constraints: ["0 ≤ nums.length ≤ 10⁵", "nums is a non-decreasing array"],
    starterCode: {
      javascript: `function searchRange(nums, target) {
  // Write your solution here
  
}

// Test cases
console.log(searchRange([5, 7, 7, 8, 8, 10], 8)); // Expected: [3, 4]
console.log(searchRange([5, 7, 7, 8, 8, 10], 6)); // Expected: [-1, -1]
console.log(searchRange([], 0)); // Expected: [-1, -1]`,
      python: `def searchRange(nums, target):
    # Write your solution here
    pass

# Test cases
print(searchRange([5, 7, 7, 8, 8, 10], 8))  # Expected: [3, 4]
print(searchRange([5, 7, 7, 8, 8, 10], 6))  # Expected: [-1, -1]
print(searchRange([], 0))  # Expected: [-1, -1]`,
      java: `import java.util.*;

public class Main {
    public static int[] searchRange(int[] nums, int target) {
        // Write your solution here
        
        return new int[]{-1, -1};
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(searchRange(new int[]{5, 7, 7, 8, 8, 10}, 8)));
        System.out.println(Arrays.toString(searchRange(new int[]{5, 7, 7, 8, 8, 10}, 6)));
        System.out.println(Arrays.toString(searchRange(new int[]{}, 0)));
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

vector<int> searchRange(vector<int>& nums, int target) {
    // Write your solution here
    
    return {-1, -1};
}

void printVector(const vector<int>& v) {
    cout << "[";
    for (int i = 0; i < v.size(); i++) {
        cout << v[i];
        if (i + 1 < v.size()) cout << ", ";
    }
    cout << "]";
}

int main() {
    vector<int> t1 = {5, 7, 7, 8, 8, 10};
    vector<int> t3 = {};

    printVector(searchRange(t1, 8));
    cout << endl;
    printVector(searchRange(t1, 6));
    cout << endl;
    printVector(searchRange(t3, 0));

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "[3,4]\n[-1,-1]\n[-1,-1]",
      python: "[3, 4]\n[-1, -1]\n[-1, -1]",
      java: "[3, 4]\n[-1, -1]\n[-1, -1]",
      cpp: "[3, 4]\n[-1, -1]\n[-1, -1]",
    },
  },

  "rotate-image": {
    id: "rotate-image",
    title: "Rotate Image",
    difficulty: "Medium",
    category: "Matrix",
    description: {
      text: "You are given an n x n 2D matrix representing an image, rotate the image by 90 degrees (clockwise).",
      notes: ["You have to rotate the image in-place, which means you have to modify the input 2D matrix directly."],
    },
    examples: [
      { input: "matrix = [[1,2,3],[4,5,6],[7,8,9]]", output: "[[7,4,1],[8,5,2],[9,6,3]]" },
      {
        input: "matrix = [[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]]",
        output: "[[15,13,2,5],[14,3,4,1],[12,6,8,9],[16,7,10,11]]",
      },
    ],
    constraints: ["n == matrix.length == matrix[i].length", "1 ≤ n ≤ 20"],
    starterCode: {
      javascript: `function rotateImage(matrix) {
  // Write your solution here
  
}

// Test cases
let m1 = [[1,2,3],[4,5,6],[7,8,9]];
rotateImage(m1);
console.log(JSON.stringify(m1));

let m2 = [[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]];
rotateImage(m2);
console.log(JSON.stringify(m2));`,
      python: `def rotateImage(matrix):
    # Write your solution here
    pass

# Test cases
m1 = [[1,2,3],[4,5,6],[7,8,9]]
rotateImage(m1)
print(m1)

m2 = [[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]]
rotateImage(m2)
print(m2)`,
      java: `import java.util.*;

public class Main {
    public static void rotateImage(int[][] matrix) {
        // Write your solution here
        
    }

    public static void main(String[] args) {
        int[][] m1 = {{1,2,3},{4,5,6},{7,8,9}};
        rotateImage(m1);
        System.out.println(Arrays.deepToString(m1));

        int[][] m2 = {{5,1,9,11},{2,4,8,10},{13,3,6,7},{15,14,12,16}};
        rotateImage(m2);
        System.out.println(Arrays.deepToString(m2));
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

void rotateImage(vector<vector<int>>& matrix) {
    // Write your solution here
    
}

void printMatrix(const vector<vector<int>>& m) {
    cout << "[";
    for (int i = 0; i < m.size(); i++) {
        cout << "[";
        for (int j = 0; j < m[i].size(); j++) {
            cout << m[i][j];
            if (j + 1 < m[i].size()) cout << ", ";
        }
        cout << "]";
        if (i + 1 < m.size()) cout << ", ";
    }
    cout << "]";
}

int main() {
    vector<vector<int>> m1 = {{1,2,3},{4,5,6},{7,8,9}};
    rotateImage(m1);
    printMatrix(m1);
    cout << endl;

    vector<vector<int>> m2 = {{5,1,9,11},{2,4,8,10},{13,3,6,7},{15,14,12,16}};
    rotateImage(m2);
    printMatrix(m2);

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "[[7,4,1],[8,5,2],[9,6,3]]\n[[15,13,2,5],[14,3,4,1],[12,6,8,9],[16,7,10,11]]",
      python: "[[7, 4, 1], [8, 5, 2], [9, 6, 3]]\n[[15, 13, 2, 5], [14, 3, 4, 1], [12, 6, 8, 9], [16, 7, 10, 11]]",
      java: "[[7, 4, 1], [8, 5, 2], [9, 6, 3]]\n[[15, 13, 2, 5], [14, 3, 4, 1], [12, 6, 8, 9], [16, 7, 10, 11]]",
      cpp: "[[7, 4, 1], [8, 5, 2], [9, 6, 3]]\n[[15, 13, 2, 5], [14, 3, 4, 1], [12, 6, 8, 9], [16, 7, 10, 11]]",
    },
  },

  "search-a-2d-matrix": {
    id: "search-a-2d-matrix",
    title: "Search a 2D Matrix",
    difficulty: "Medium",
    category: "Matrix • Binary Search",
    description: {
      text: "You are given an m x n integer matrix with each row sorted in non-decreasing order and the first integer of each row greater than the last integer of the previous row.",
      notes: ["Given an integer target, return true if target is in matrix or false otherwise in O(log(m * n)) time."],
    },
    examples: [
      { input: "matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 3", output: "true" },
      { input: "matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 13", output: "false" },
    ],
    constraints: ["m == matrix.length", "n == matrix[i].length", "1 ≤ m, n ≤ 100"],
    starterCode: {
      javascript: `function searchMatrix(matrix, target) {
  // Write your solution here
  
}

// Test cases
const mat = [[1,3,5,7],[10,11,16,20],[23,30,34,60]];
console.log(searchMatrix(mat, 3)); // Expected: true
console.log(searchMatrix(mat, 13)); // Expected: false`,
      python: `def searchMatrix(matrix, target):
    # Write your solution here
    pass

# Test cases
mat = [[1,3,5,7],[10,11,16,20],[23,30,34,60]]
print(searchMatrix(mat, 3))  # Expected: True
print(searchMatrix(mat, 13))  # Expected: False`,
      java: `public class Main {
    public static boolean searchMatrix(int[][] matrix, int target) {
        // Write your solution here
        
        return false;
    }

    public static void main(String[] args) {
        int[][] mat = {{1,3,5,7},{10,11,16,20},{23,30,34,60}};
        System.out.println(searchMatrix(mat, 3)); // Expected: true
        System.out.println(searchMatrix(mat, 13)); // Expected: false
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

bool searchMatrix(vector<vector<int>>& matrix, int target) {
    // Write your solution here
    
    return false;
}

int main() {
    vector<vector<int>> mat = {{1,3,5,7},{10,11,16,20},{23,30,34,60}};

    cout << boolalpha;
    cout << searchMatrix(mat, 3) << endl; // Expected: true
    cout << searchMatrix(mat, 13) << endl; // Expected: false

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "true\nfalse",
      python: "True\nFalse",
      java: "true\nfalse",
      cpp: "true\nfalse",
    },
  },

  "kth-largest-element-in-an-array": {
    id: "kth-largest-element-in-an-array",
    title: "Kth Largest Element in an Array",
    difficulty: "Medium",
    category: "Array • Heap",
    description: {
      text: "Given an integer array nums and an integer k, return the kth largest element in the array.",
      notes: ["Note that it is the kth largest element in the sorted order, not the kth distinct element."],
    },
    examples: [
      { input: "nums = [3,2,1,5,6,4], k = 2", output: "5" },
      { input: "nums = [3,2,3,1,2,4,5,5,6], k = 4", output: "4" },
    ],
    constraints: ["1 ≤ k ≤ nums.length ≤ 10⁵", "-10⁴ ≤ nums[i] ≤ 10⁴"],
    starterCode: {
      javascript: `function findKthLargest(nums, k) {
  // Write your solution here
  
}

// Test cases
console.log(findKthLargest([3, 2, 1, 5, 6, 4], 2)); // Expected: 5
console.log(findKthLargest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4)); // Expected: 4`,
      python: `def findKthLargest(nums, k):
    # Write your solution here
    pass

# Test cases
print(findKthLargest([3, 2, 1, 5, 6, 4], 2))  # Expected: 5
print(findKthLargest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4))  # Expected: 4`,
      java: `public class Main {
    public static int findKthLargest(int[] nums, int k) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(findKthLargest(new int[]{3, 2, 1, 5, 6, 4}, 2)); // Expected: 5
        System.out.println(findKthLargest(new int[]{3, 2, 3, 1, 2, 4, 5, 5, 6}, 4)); // Expected: 4
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int findKthLargest(vector<int>& nums, int k) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> t1 = {3, 2, 1, 5, 6, 4};
    vector<int> t2 = {3, 2, 3, 1, 2, 4, 5, 5, 6};

    cout << findKthLargest(t1, 2) << endl; // Expected: 5
    cout << findKthLargest(t2, 4) << endl; // Expected: 4

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "5\n4",
      python: "5\n4",
      java: "5\n4",
      cpp: "5\n4",
    },
  },

  "top-k-frequent-elements": {
    id: "top-k-frequent-elements",
    title: "Top K Frequent Elements",
    difficulty: "Medium",
    category: "Array • Heap • Hash Table",
    description: {
      text: "Given an integer array nums and an integer k, return the k most frequent elements ordered from most frequent to least frequent.",
      notes: ["Your algorithm's time complexity must be better than O(n log n), where n is the array's size."],
    },
    examples: [
      { input: "nums = [1,1,1,2,2,3], k = 2", output: "[1,2]" },
      { input: "nums = [1], k = 1", output: "[1]" },
    ],
    constraints: ["1 ≤ nums.length ≤ 10⁵", "k is in the range [1, number of unique elements]"],
    starterCode: {
      javascript: `function topKFrequent(nums, k) {
  // Write your solution here
  
}

// Test cases
console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2)); // Expected: [1, 2]
console.log(topKFrequent([1], 1)); // Expected: [1]`,
      python: `def topKFrequent(nums, k):
    # Write your solution here
    pass

# Test cases
print(topKFrequent([1, 1, 1, 2, 2, 3], 2))  # Expected: [1, 2]
print(topKFrequent([1], 1))  # Expected: [1]`,
      java: `import java.util.*;

public class Main {
    public static int[] topKFrequent(int[] nums, int k) {
        // Write your solution here
        
        return new int[0];
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(topKFrequent(new int[]{1, 1, 1, 2, 2, 3}, 2)));
        System.out.println(Arrays.toString(topKFrequent(new int[]{1}, 1)));
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

vector<int> topKFrequent(vector<int>& nums, int k) {
    // Write your solution here
    
    return {};
}

void printVector(const vector<int>& v) {
    cout << "[";
    for (int i = 0; i < v.size(); i++) {
        cout << v[i];
        if (i + 1 < v.size()) cout << ", ";
    }
    cout << "]";
}

int main() {
    vector<int> t1 = {1, 1, 1, 2, 2, 3};
    vector<int> t2 = {1};

    printVector(topKFrequent(t1, 2));
    cout << endl;
    printVector(topKFrequent(t2, 1));

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "[1,2]\n[1]",
      python: "[1, 2]\n[1]",
      java: "[1, 2]\n[1]",
      cpp: "[1, 2]\n[1]",
    },
  },

  "best-time-to-buy-and-sell-stock-ii": {
    id: "best-time-to-buy-and-sell-stock-ii",
    title: "Best Time to Buy and Sell Stock II",
    difficulty: "Medium",
    category: "Array • Greedy",
    description: {
      text: "You are given an integer array prices where prices[i] is the price of a given stock on the ith day. On each day, you may decide to buy and/or sell the stock.",
      notes: ["Find and return the maximum profit you can achieve."],
    },
    examples: [
      { input: "prices = [7,1,5,3,6,4]", output: "7" },
      { input: "prices = [1,2,3,4,5]", output: "4" },
      { input: "prices = [7,6,4,3,1]", output: "0" },
    ],
    constraints: ["1 ≤ prices.length ≤ 3 * 10⁴", "0 ≤ prices[i] ≤ 10⁴"],
    starterCode: {
      javascript: `function maxProfitII(prices) {
  // Write your solution here
  
}

// Test cases
console.log(maxProfitII([7, 1, 5, 3, 6, 4])); // Expected: 7
console.log(maxProfitII([1, 2, 3, 4, 5])); // Expected: 4
console.log(maxProfitII([7, 6, 4, 3, 1])); // Expected: 0`,
      python: `def maxProfitII(prices):
    # Write your solution here
    pass

# Test cases
print(maxProfitII([7, 1, 5, 3, 6, 4]))  # Expected: 7
print(maxProfitII([1, 2, 3, 4, 5]))  # Expected: 4
print(maxProfitII([7, 6, 4, 3, 1]))  # Expected: 0`,
      java: `public class Main {
    public static int maxProfitII(int[] prices) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(maxProfitII(new int[]{7, 1, 5, 3, 6, 4})); // Expected: 7
        System.out.println(maxProfitII(new int[]{1, 2, 3, 4, 5})); // Expected: 4
        System.out.println(maxProfitII(new int[]{7, 6, 4, 3, 1})); // Expected: 0
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int maxProfitII(vector<int>& prices) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> t1 = {7, 1, 5, 3, 6, 4};
    vector<int> t2 = {1, 2, 3, 4, 5};
    vector<int> t3 = {7, 6, 4, 3, 1};

    cout << maxProfitII(t1) << endl; // Expected: 7
    cout << maxProfitII(t2) << endl; // Expected: 4
    cout << maxProfitII(t3) << endl; // Expected: 0

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "7\n4\n0",
      python: "7\n4\n0",
      java: "7\n4\n0",
      cpp: "7\n4\n0",
    },
  },
};
