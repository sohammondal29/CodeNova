export const PROBLEMS_2 = {
  "search-in-rotated-sorted-array": {
    id: "search-in-rotated-sorted-array",
    title: "Search in Rotated Sorted Array",
    difficulty: "Medium",
    category: "Array • Binary Search",
    description: {
      text: "Given the rotated sorted array nums of distinct values and an integer target, return the index of target if it is in nums, or -1 if it is not in nums.",
      notes: ["You must write an algorithm with O(log n) runtime complexity."],
    },
    examples: [
      { input: "nums = [4,5,6,7,0,1,2], target = 0", output: "4" },
      { input: "nums = [4,5,6,7,0,1,2], target = 3", output: "-1" },
      { input: "nums = [1], target = 0", output: "-1" },
    ],
    constraints: [
      "1 ≤ nums.length ≤ 5000",
      "-10⁴ ≤ nums[i], target ≤ 10⁴",
      "All values of nums are unique",
    ],
    starterCode: {
      javascript: `function search(nums, target) {
  // Write your solution here
  
}

// Test cases
console.log(search([4, 5, 6, 7, 0, 1, 2], 0)); // Expected: 4
console.log(search([4, 5, 6, 7, 0, 1, 2], 3)); // Expected: -1
console.log(search([1], 0)); // Expected: -1`,
      python: `def search(nums, target):
    # Write your solution here
    pass

# Test cases
print(search([4, 5, 6, 7, 0, 1, 2], 0))  # Expected: 4
print(search([4, 5, 6, 7, 0, 1, 2], 3))  # Expected: -1
print(search([1], 0))  # Expected: -1`,
      java: `public class Main {
    public static int search(int[] nums, int target) {
        // Write your solution here
        
        return -1;
    }

    public static void main(String[] args) {
        System.out.println(search(new int[]{4, 5, 6, 7, 0, 1, 2}, 0)); // Expected: 4
        System.out.println(search(new int[]{4, 5, 6, 7, 0, 1, 2}, 3)); // Expected: -1
        System.out.println(search(new int[]{1}, 0)); // Expected: -1
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int search(vector<int>& nums, int target) {
    // Write your solution here
    
    return -1;
}

int main() {
    vector<int> test1 = {4, 5, 6, 7, 0, 1, 2};
    vector<int> test3 = {1};

    cout << search(test1, 0) << endl; // Expected: 4
    cout << search(test1, 3) << endl; // Expected: -1
    cout << search(test3, 0) << endl; // Expected: -1

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "4\n-1\n-1",
      python: "4\n-1\n-1",
      java: "4\n-1\n-1",
      cpp: "4\n-1\n-1",
    },
  },

  "find-minimum-in-rotated-sorted-array": {
    id: "find-minimum-in-rotated-sorted-array",
    title: "Find Minimum in Rotated Sorted Array",
    difficulty: "Medium",
    category: "Array • Binary Search",
    description: {
      text: "Suppose an array of length n sorted in ascending order is rotated between 1 and n times. Given the sorted rotated array nums of unique elements, return the minimum element of this array.",
      notes: ["You must write an algorithm that runs in O(log n) time."],
    },
    examples: [
      { input: "nums = [3,4,5,1,2]", output: "1" },
      { input: "nums = [4,5,6,7,0,1,2]", output: "0" },
      { input: "nums = [11,13,15,17]", output: "11" },
    ],
    constraints: [
      "n == nums.length",
      "1 ≤ n ≤ 5000",
      "All the integers of nums are unique",
    ],
    starterCode: {
      javascript: `function findMin(nums) {
  // Write your solution here
  
}

// Test cases
console.log(findMin([3, 4, 5, 1, 2])); // Expected: 1
console.log(findMin([4, 5, 6, 7, 0, 1, 2])); // Expected: 0
console.log(findMin([11, 13, 15, 17])); // Expected: 11`,
      python: `def findMin(nums):
    # Write your solution here
    pass

# Test cases
print(findMin([3, 4, 5, 1, 2]))  # Expected: 1
print(findMin([4, 5, 6, 7, 0, 1, 2]))  # Expected: 0
print(findMin([11, 13, 15, 17]))  # Expected: 11`,
      java: `public class Main {
    public static int findMin(int[] nums) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(findMin(new int[]{3, 4, 5, 1, 2})); // Expected: 1
        System.out.println(findMin(new int[]{4, 5, 6, 7, 0, 1, 2})); // Expected: 0
        System.out.println(findMin(new int[]{11, 13, 15, 17})); // Expected: 11
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int findMin(vector<int>& nums) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> test1 = {3, 4, 5, 1, 2};
    vector<int> test2 = {4, 5, 6, 7, 0, 1, 2};
    vector<int> test3 = {11, 13, 15, 17};

    cout << findMin(test1) << endl; // Expected: 1
    cout << findMin(test2) << endl; // Expected: 0
    cout << findMin(test3) << endl; // Expected: 11

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "1\n0\n11",
      python: "1\n0\n11",
      java: "1\n0\n11",
      cpp: "1\n0\n11",
    },
  },

  "merge-intervals": {
    id: "merge-intervals",
    title: "Merge Intervals",
    difficulty: "Medium",
    category: "Array • Intervals",
    description: {
      text: "Given an array of intervals where intervals[i] = [start_i, end_i], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.",
      notes: [],
    },
    examples: [
      {
        input: "intervals = [[1,3],[2,6],[8,10],[15,18]]",
        output: "[[1,6],[8,10],[15,18]]",
      },
      { input: "intervals = [[1,4],[4,5]]", output: "[[1,5]]" },
    ],
    constraints: ["1 ≤ intervals.length ≤ 10⁴", "intervals[i].length == 2"],
    starterCode: {
      javascript: `function merge(intervals) {
  // Write your solution here
  
}

// Test cases
console.log(JSON.stringify(merge([[1,3],[2,6],[8,10],[15,18]]))); // Expected: [[1,6],[8,10],[15,18]]
console.log(JSON.stringify(merge([[1,4],[4,5]]))); // Expected: [[1,5]]`,
      python: `def merge(intervals):
    # Write your solution here
    pass

# Test cases
print(merge([[1,3],[2,6],[8,10],[15,18]]))  # Expected: [[1, 6], [8, 10], [15, 18]]
print(merge([[1,4],[4,5]]))  # Expected: [[1, 5]]`,
      java: `import java.util.*;

public class Main {
    public static int[][] merge(int[][] intervals) {
        // Write your solution here
        
        return new int[0][0];
    }

    public static void main(String[] args) {
        System.out.println(Arrays.deepToString(merge(new int[][]{{1,3},{2,6},{8,10},{15,18}})));
        System.out.println(Arrays.deepToString(merge(new int[][]{{1,4},{4,5}})));
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> merge(vector<vector<int>>& intervals) {
    // Write your solution here
    
    return {};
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
    vector<vector<int>> t1 = {{1,3},{2,6},{8,10},{15,18}};
    vector<vector<int>> t2 = {{1,4},{4,5}};

    printMatrix(merge(t1));
    cout << endl;
    printMatrix(merge(t2));

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "[[1,6],[8,10],[15,18]]\n[[1,5]]",
      python: "[[1, 6], [8, 10], [15, 18]]\n[[1, 5]]",
      java: "[[1, 6], [8, 10], [15, 18]]\n[[1, 5]]",
      cpp: "[[1, 6], [8, 10], [15, 18]]\n[[1, 5]]",
    },
  },

  "insert-interval": {
    id: "insert-interval",
    title: "Insert Interval",
    difficulty: "Medium",
    category: "Array • Intervals",
    description: {
      text: "You are given an array of non-overlapping intervals sorted in ascending order by start_i, and a newInterval = [start, end].",
      notes: [
        "Insert newInterval into intervals such that intervals is still sorted in ascending order by start_i and intervals still does not have any overlapping intervals (merge overlapping intervals if necessary).",
      ],
    },
    examples: [
      { input: "intervals = [[1,3],[6,9]], newInterval = [2,5]", output: "[[1,5],[6,9]]" },
      {
        input: "intervals = [[1,2],[3,5],[6,7],[8,10],[12,16]], newInterval = [4,8]",
        output: "[[1,2],[3,10],[12,16]]",
      },
    ],
    constraints: ["0 ≤ intervals.length ≤ 10⁴", "intervals[i].length == 2", "newInterval.length == 2"],
    starterCode: {
      javascript: `function insert(intervals, newInterval) {
  // Write your solution here
  
}

// Test cases
console.log(JSON.stringify(insert([[1,3],[6,9]], [2,5]))); // Expected: [[1,5],[6,9]]
console.log(JSON.stringify(insert([[1,2],[3,5],[6,7],[8,10],[12,16]], [4,8]))); // Expected: [[1,2],[3,10],[12,16]]`,
      python: `def insert(intervals, newInterval):
    # Write your solution here
    pass

# Test cases
print(insert([[1,3],[6,9]], [2,5]))  # Expected: [[1, 5], [6, 9]]
print(insert([[1,2],[3,5],[6,7],[8,10],[12,16]], [4,8]))  # Expected: [[1, 2], [3, 10], [12, 16]]`,
      java: `import java.util.*;

public class Main {
    public static int[][] insert(int[][] intervals, int[] newInterval) {
        // Write your solution here
        
        return new int[0][0];
    }

    public static void main(String[] args) {
        System.out.println(Arrays.deepToString(insert(new int[][]{{1,3},{6,9}}, new int[]{2,5})));
        System.out.println(Arrays.deepToString(insert(new int[][]{{1,2},{3,5},{6,7},{8,10},{12,16}}, new int[]{4,8})));
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> insert(vector<vector<int>>& intervals, vector<int>& newInterval) {
    // Write your solution here
    
    return {};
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
    vector<vector<int>> t1 = {{1,3},{6,9}};
    vector<int> n1 = {2,5};
    vector<vector<int>> t2 = {{1,2},{3,5},{6,7},{8,10},{12,16}};
    vector<int> n2 = {4,8};

    printMatrix(insert(t1, n1));
    cout << endl;
    printMatrix(insert(t2, n2));

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "[[1,5],[6,9]]\n[[1,2],[3,10],[12,16]]",
      python: "[[1, 5], [6, 9]]\n[[1, 2], [3, 10], [12, 16]]",
      java: "[[1, 5], [6, 9]]\n[[1, 2], [3, 10], [12, 16]]",
      cpp: "[[1, 5], [6, 9]]\n[[1, 2], [3, 10], [12, 16]]",
    },
  },

  "coin-change": {
    id: "coin-change",
    title: "Coin Change",
    difficulty: "Medium",
    category: "Dynamic Programming",
    description: {
      text: "You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money.",
      notes: [
        "Return the fewest number of coins that you need to make up that amount.",
        "If that amount of money cannot be made up by any combination of the coins, return -1.",
        "You may assume that you have an infinite number of each kind of coin.",
      ],
    },
    examples: [
      { input: "coins = [1,2,5], amount = 11", output: "3", explanation: "11 = 5 + 5 + 1." },
      { input: "coins = [2], amount = 3", output: "-1" },
      { input: "coins = [1], amount = 0", output: "0" },
    ],
    constraints: ["1 ≤ coins.length ≤ 12", "1 ≤ coins[i] ≤ 2³¹ - 1", "0 ≤ amount ≤ 10⁴"],
    starterCode: {
      javascript: `function coinChange(coins, amount) {
  // Write your solution here
  
}

// Test cases
console.log(coinChange([1, 2, 5], 11)); // Expected: 3
console.log(coinChange([2], 3)); // Expected: -1
console.log(coinChange([1], 0)); // Expected: 0`,
      python: `def coinChange(coins, amount):
    # Write your solution here
    pass

# Test cases
print(coinChange([1, 2, 5], 11))  # Expected: 3
print(coinChange([2], 3))  # Expected: -1
print(coinChange([1], 0))  # Expected: 0`,
      java: `public class Main {
    public static int coinChange(int[] coins, int amount) {
        // Write your solution here
        
        return -1;
    }

    public static void main(String[] args) {
        System.out.println(coinChange(new int[]{1, 2, 5}, 11)); // Expected: 3
        System.out.println(coinChange(new int[]{2}, 3)); // Expected: -1
        System.out.println(coinChange(new int[]{1}, 0)); // Expected: 0
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int coinChange(vector<int>& coins, int amount) {
    // Write your solution here
    
    return -1;
}

int main() {
    vector<int> c1 = {1, 2, 5};
    vector<int> c2 = {2};
    vector<int> c3 = {1};

    cout << coinChange(c1, 11) << endl; // Expected: 3
    cout << coinChange(c2, 3) << endl; // Expected: -1
    cout << coinChange(c3, 0) << endl; // Expected: 0

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "3\n-1\n0",
      python: "3\n-1\n0",
      java: "3\n-1\n0",
      cpp: "3\n-1\n0",
    },
  },
  "house-robber": {
    id: "house-robber",
    title: "House Robber",
    difficulty: "Medium",
    category: "Dynamic Programming",
    description: {
      text: "You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed, the only constraint stopping you from robbing each of them is that adjacent houses have security systems connected and it will automatically contact the police if two adjacent houses were broken into on the same night.",
      notes: [
        "Given an integer array nums representing the amount of money of each house, return the maximum amount of money you can rob tonight without alerting the police.",
      ],
    },
    examples: [
      { input: "nums = [1,2,3,1]", output: "4", explanation: "Rob house 1 (1) + house 3 (3) = 4." },
      { input: "nums = [2,7,9,3,1]", output: "12", explanation: "Rob house 1 (2) + house 3 (9) + house 5 (1) = 12." },
    ],
    constraints: ["1 ≤ nums.length ≤ 100", "0 ≤ nums[i] ≤ 400"],
    starterCode: {
      javascript: `function rob(nums) {
  // Write your solution here
  
}

// Test cases
console.log(rob([1, 2, 3, 1])); // Expected: 4
console.log(rob([2, 7, 9, 3, 1])); // Expected: 12`,
      python: `def rob(nums):
    # Write your solution here
    pass

# Test cases
print(rob([1, 2, 3, 1]))  # Expected: 4
print(rob([2, 7, 9, 3, 1]))  # Expected: 12`,
      java: `public class Main {
    public static int rob(int[] nums) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(rob(new int[]{1, 2, 3, 1})); // Expected: 4
        System.out.println(rob(new int[]{2, 7, 9, 3, 1})); // Expected: 12
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int rob(vector<int>& nums) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> test1 = {1, 2, 3, 1};
    vector<int> test2 = {2, 7, 9, 3, 1};

    cout << rob(test1) << endl; // Expected: 4
    cout << rob(test2) << endl; // Expected: 12

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "4\n12",
      python: "4\n12",
      java: "4\n12",
      cpp: "4\n12",
    },
  },

  "longest-increasing-subsequence": {
    id: "longest-increasing-subsequence",
    title: "Longest Increasing Subsequence",
    difficulty: "Medium",
    category: "Dynamic Programming • Binary Search",
    description: {
      text: "Given an integer array nums, return the length of the longest strictly increasing subsequence.",
      notes: [],
    },
    examples: [
      {
        input: "nums = [10,9,2,5,3,7,101,18]",
        output: "4",
        explanation: "The longest increasing subsequence is [2,3,7,101], therefore the length is 4.",
      },
      { input: "nums = [0,1,0,3,2,3]", output: "4" },
      { input: "nums = [7,7,7,7,7,7,7]", output: "1" },
    ],
    constraints: ["1 ≤ nums.length ≤ 2500", "-10⁴ ≤ nums[i] ≤ 10⁴"],
    starterCode: {
      javascript: `function lengthOfLIS(nums) {
  // Write your solution here
  
}

// Test cases
console.log(lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18])); // Expected: 4
console.log(lengthOfLIS([0, 1, 0, 3, 2, 3])); // Expected: 4
console.log(lengthOfLIS([7, 7, 7, 7, 7, 7, 7])); // Expected: 1`,
      python: `def lengthOfLIS(nums):
    # Write your solution here
    pass

# Test cases
print(lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18]))  # Expected: 4
print(lengthOfLIS([0, 1, 0, 3, 2, 3]))  # Expected: 4
print(lengthOfLIS([7, 7, 7, 7, 7, 7, 7]))  # Expected: 1`,
      java: `public class Main {
    public static int lengthOfLIS(int[] nums) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(lengthOfLIS(new int[]{10, 9, 2, 5, 3, 7, 101, 18})); // Expected: 4
        System.out.println(lengthOfLIS(new int[]{0, 1, 0, 3, 2, 3})); // Expected: 4
        System.out.println(lengthOfLIS(new int[]{7, 7, 7, 7, 7, 7, 7})); // Expected: 1
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int lengthOfLIS(vector<int>& nums) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> t1 = {10, 9, 2, 5, 3, 7, 101, 18};
    vector<int> t2 = {0, 1, 0, 3, 2, 3};
    vector<int> t3 = {7, 7, 7, 7, 7, 7, 7};

    cout << lengthOfLIS(t1) << endl; // Expected: 4
    cout << lengthOfLIS(t2) << endl; // Expected: 4
    cout << lengthOfLIS(t3) << endl; // Expected: 1

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "4\n4\n1",
      python: "4\n4\n1",
      java: "4\n4\n1",
      cpp: "4\n4\n1",
    },
  },

  "jump-game": {
    id: "jump-game",
    title: "Jump Game",
    difficulty: "Medium",
    category: "Array • Greedy",
    description: {
      text: "You are given an integer array nums. You are initially positioned at the array's first index, and each element in the array represents your maximum jump length at that position.",
      notes: ["Return true if you can reach the last index, or false otherwise."],
    },
    examples: [
      { input: "nums = [2,3,1,1,4]", output: "true" },
      { input: "nums = [3,2,1,0,4]", output: "false" },
    ],
    constraints: ["1 ≤ nums.length ≤ 10⁴", "0 ≤ nums[i] ≤ 10⁵"],
    starterCode: {
      javascript: `function canJump(nums) {
  // Write your solution here
  
}

// Test cases
console.log(canJump([2, 3, 1, 1, 4])); // Expected: true
console.log(canJump([3, 2, 1, 0, 4])); // Expected: false`,
      python: `def canJump(nums):
    # Write your solution here
    pass

# Test cases
print(canJump([2, 3, 1, 1, 4]))  # Expected: True
print(canJump([3, 2, 1, 0, 4]))  # Expected: False`,
      java: `public class Main {
    public static boolean canJump(int[] nums) {
        // Write your solution here
        
        return false;
    }

    public static void main(String[] args) {
        System.out.println(canJump(new int[]{2, 3, 1, 1, 4})); // Expected: true
        System.out.println(canJump(new int[]{3, 2, 1, 0, 4})); // Expected: false
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

bool canJump(vector<int>& nums) {
    // Write your solution here
    
    return false;
}

int main() {
    vector<int> t1 = {2, 3, 1, 1, 4};
    vector<int> t2 = {3, 2, 1, 0, 4};

    cout << boolalpha;
    cout << canJump(t1) << endl; // Expected: true
    cout << canJump(t2) << endl; // Expected: false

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

  "jump-game-ii": {
    id: "jump-game-ii",
    title: "Jump Game II",
    difficulty: "Medium",
    category: "Array • Greedy",
    description: {
      text: "You are given a 0-indexed array of integers nums of length n. Each element nums[i] represents the maximum length of a forward jump from index i.",
      notes: [
        "Return the minimum number of jumps to reach nums[n - 1].",
        "The test cases are generated such that you can reach nums[n - 1].",
      ],
    },
    examples: [
      { input: "nums = [2,3,1,1,4]", output: "2" },
      { input: "nums = [2,3,0,1,4]", output: "2" },
    ],
    constraints: ["1 ≤ nums.length ≤ 10⁴", "0 ≤ nums[i] ≤ 1000"],
    starterCode: {
      javascript: `function jump(nums) {
  // Write your solution here
  
}

// Test cases
console.log(jump([2, 3, 1, 1, 4])); // Expected: 2
console.log(jump([2, 3, 0, 1, 4])); // Expected: 2`,
      python: `def jump(nums):
    # Write your solution here
    pass

# Test cases
print(jump([2, 3, 1, 1, 4]))  # Expected: 2
print(jump([2, 3, 0, 1, 4]))  # Expected: 2`,
      java: `public class Main {
    public static int jump(int[] nums) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(jump(new int[]{2, 3, 1, 1, 4})); // Expected: 2
        System.out.println(jump(new int[]{2, 3, 0, 1, 4})); // Expected: 2
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int jump(vector<int>& nums) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> t1 = {2, 3, 1, 1, 4};
    vector<int> t2 = {2, 3, 0, 1, 4};

    cout << jump(t1) << endl; // Expected: 2
    cout << jump(t2) << endl; // Expected: 2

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

  "spiral-matrix": {
    id: "spiral-matrix",
    title: "Spiral Matrix",
    difficulty: "Medium",
    category: "Matrix • Simulation",
    description: {
      text: "Given an m x n matrix, return all elements of the matrix in spiral order.",
      notes: [],
    },
    examples: [
      { input: "matrix = [[1,2,3],[4,5,6],[7,8,9]]", output: "[1,2,3,6,9,8,7,4,5]" },
      { input: "matrix = [[1,2,3,4],[5,6,7,8],[9,10,11,12]]", output: "[1,2,3,4,8,12,11,10,9,5,6,7]" },
    ],
    constraints: ["m == matrix.length", "n == matrix[i].length", "1 ≤ m, n ≤ 10"],
    starterCode: {
      javascript: `function spiralOrder(matrix) {
  // Write your solution here
  
}

// Test cases
console.log(spiralOrder([[1,2,3],[4,5,6],[7,8,9]])); // Expected: [1,2,3,6,9,8,7,4,5]
console.log(spiralOrder([[1,2,3,4],[5,6,7,8],[9,10,11,12]])); // Expected: [1,2,3,4,8,12,11,10,9,5,6,7]`,
      python: `def spiralOrder(matrix):
    # Write your solution here
    pass

# Test cases
print(spiralOrder([[1,2,3],[4,5,6],[7,8,9]]))
print(spiralOrder([[1,2,3,4],[5,6,7,8],[9,10,11,12]]))`,
      java: `import java.util.*;

public class Main {
    public static List<Integer> spiralOrder(int[][] matrix) {
        // Write your solution here
        
        return new ArrayList<>();
    }

    public static void main(String[] args) {
        System.out.println(spiralOrder(new int[][]{{1,2,3},{4,5,6},{7,8,9}}));
        System.out.println(spiralOrder(new int[][]{{1,2,3,4},{5,6,7,8},{9,10,11,12}}));
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

vector<int> spiralOrder(vector<vector<int>>& matrix) {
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
    vector<vector<int>> m1 = {{1,2,3},{4,5,6},{7,8,9}};
    vector<vector<int>> m2 = {{1,2,3,4},{5,6,7,8},{9,10,11,12}};

    printVector(spiralOrder(m1));
    cout << endl;
    printVector(spiralOrder(m2));

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "[1,2,3,6,9,8,7,4,5]\n[1,2,3,4,8,12,11,10,9,5,6,7]",
      python: "[1, 2, 3, 6, 9, 8, 7, 4, 5]\n[1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]",
      java: "[1, 2, 3, 6, 9, 8, 7, 4, 5]\n[1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]",
      cpp: "[1, 2, 3, 6, 9, 8, 7, 4, 5]\n[1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]",
    },
  },

  "set-matrix-zeroes": {
    id: "set-matrix-zeroes",
    title: "Set Matrix Zeroes",
    difficulty: "Medium",
    category: "Matrix • Array",
    description: {
      text: "Given an m x n integer matrix, if an element is 0, set its entire row and column to 0's.",
      notes: ["You must do it in place."],
    },
    examples: [
      { input: "matrix = [[1,1,1],[1,0,1],[1,1,1]]", output: "[[1,0,1],[0,0,0],[1,0,1]]" },
      { input: "matrix = [[0,1,2,0],[3,4,5,2],[1,3,1,5]]", output: "[[0,0,0,0],[0,4,5,0],[0,3,1,0]]" },
    ],
    constraints: ["m == matrix.length", "n == matrix[0].length", "1 ≤ m, n ≤ 200"],
    starterCode: {
      javascript: `function setZeroes(matrix) {
  // Write your solution here
  
}

// Test cases
let m1 = [[1,1,1],[1,0,1],[1,1,1]];
setZeroes(m1);
console.log(JSON.stringify(m1)); // Expected: [[1,0,1],[0,0,0],[1,0,1]]

let m2 = [[0,1,2,0],[3,4,5,2],[1,3,1,5]];
setZeroes(m2);
console.log(JSON.stringify(m2)); // Expected: [[0,0,0,0],[0,4,5,0],[0,3,1,0]]`,
      python: `def setZeroes(matrix):
    # Write your solution here
    pass

# Test cases
m1 = [[1,1,1],[1,0,1],[1,1,1]]
setZeroes(m1)
print(m1)

m2 = [[0,1,2,0],[3,4,5,2],[1,3,1,5]]
setZeroes(m2)
print(m2)`,
      java: `import java.util.*;

public class Main {
    public static void setZeroes(int[][] matrix) {
        // Write your solution here
        
    }

    public static void main(String[] args) {
        int[][] m1 = {{1,1,1},{1,0,1},{1,1,1}};
        setZeroes(m1);
        System.out.println(Arrays.deepToString(m1));

        int[][] m2 = {{0,1,2,0},{3,4,5,2},{1,3,1,5}};
        setZeroes(m2);
        System.out.println(Arrays.deepToString(m2));
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

void setZeroes(vector<vector<int>>& matrix) {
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
    vector<vector<int>> m1 = {{1,1,1},{1,0,1},{1,1,1}};
    setZeroes(m1);
    printMatrix(m1);
    cout << endl;

    vector<vector<int>> m2 = {{0,1,2,0},{3,4,5,2},{1,3,1,5}};
    setZeroes(m2);
    printMatrix(m2);

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "[[1,0,1],[0,0,0],[1,0,1]]\n[[0,0,0,0],[0,4,5,0],[0,3,1,0]]",
      python: "[[1, 0, 1], [0, 0, 0], [1, 0, 1]]\n[[0, 0, 0, 0], [0, 4, 5, 0], [0, 3, 1, 0]]",
      java: "[[1, 0, 1], [0, 0, 0], [1, 0, 1]]\n[[0, 0, 0, 0], [0, 4, 5, 0], [0, 3, 1, 0]]",
      cpp: "[[1, 0, 1], [0, 0, 0], [1, 0, 1]]\n[[0, 0, 0, 0], [0, 4, 5, 0], [0, 3, 1, 0]]",
    },
  },

  "daily-temperatures": {
    id: "daily-temperatures",
    title: "Daily Temperatures",
    difficulty: "Medium",
    category: "Array • Monotonic Stack",
    description: {
      text: "Given an array of integers temperatures represents the daily temperatures, return an array answer such that answer[i] is the number of days you have to wait after the ith day to get a warmer temperature.",
      notes: ["If there is no future day for which this is possible, keep answer[i] == 0 instead."],
    },
    examples: [
      { input: "temperatures = [73,74,75,71,69,72,76,73]", output: "[1,1,4,2,1,1,0,0]" },
      { input: "temperatures = [30,40,50,60]", output: "[1,1,1,0]" },
      { input: "temperatures = [30,60,90]", output: "[1,1,0]" },
    ],
    constraints: ["1 ≤ temperatures.length ≤ 10⁵", "30 ≤ temperatures[i] ≤ 100"],
    starterCode: {
      javascript: `function dailyTemperatures(temperatures) {
  // Write your solution here
  
}

// Test cases
console.log(dailyTemperatures([73,74,75,71,69,72,76,73])); // Expected: [1,1,4,2,1,1,0,0]
console.log(dailyTemperatures([30,40,50,60])); // Expected: [1,1,1,0]
console.log(dailyTemperatures([30,60,90])); // Expected: [1,1,0]`,
      python: `def dailyTemperatures(temperatures):
    # Write your solution here
    pass

# Test cases
print(dailyTemperatures([73,74,75,71,69,72,76,73]))
print(dailyTemperatures([30,40,50,60]))
print(dailyTemperatures([30,60,90]))`,
      java: `import java.util.*;

public class Main {
    public static int[] dailyTemperatures(int[] temperatures) {
        // Write your solution here
        
        return new int[0];
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(dailyTemperatures(new int[]{73,74,75,71,69,72,76,73})));
        System.out.println(Arrays.toString(dailyTemperatures(new int[]{30,40,50,60})));
        System.out.println(Arrays.toString(dailyTemperatures(new int[]{30,60,90})));
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

vector<int> dailyTemperatures(vector<int>& temperatures) {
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
    vector<int> t1 = {73,74,75,71,69,72,76,73};
    vector<int> t2 = {30,40,50,60};
    vector<int> t3 = {30,60,90};

    printVector(dailyTemperatures(t1));
    cout << endl;
    printVector(dailyTemperatures(t2));
    cout << endl;
    printVector(dailyTemperatures(t3));

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "[1,1,4,2,1,1,0,0]\n[1,1,1,0]\n[1,1,0]",
      python: "[1, 1, 4, 2, 1, 1, 0, 0]\n[1, 1, 1, 0]\n[1, 1, 0]",
      java: "[1, 1, 4, 2, 1, 1, 0, 0]\n[1, 1, 1, 0]\n[1, 1, 0]",
      cpp: "[1, 1, 4, 2, 1, 1, 0, 0]\n[1, 1, 1, 0]\n[1, 1, 0]",
    },
  },

  "koko-eating-bananas": {
    id: "koko-eating-bananas",
    title: "Koko Eating Bananas",
    difficulty: "Medium",
    category: "Array • Binary Search",
    description: {
      text: "Koko loves to eat bananas. There are n piles of bananas, the ith pile has piles[i] bananas. The guards have gone and will come back in h hours.",
      notes: [
        "Koko can decide her bananas-per-hour eating speed of k. Each hour, she chooses some pile of bananas and eats k bananas from that pile. If the pile has less than k bananas, she eats all of them instead and will not eat any more bananas during this hour.",
        "Return the minimum integer k such that she can eat all the bananas within h hours.",
      ],
    },
    examples: [
      { input: "piles = [3,6,7,11], h = 8", output: "4" },
      { input: "piles = [30,11,23,4,20], h = 5", output: "30" },
      { input: "piles = [30,11,23,4,20], h = 6", output: "23" },
    ],
    constraints: ["1 ≤ piles.length ≤ 10⁴", "piles.length ≤ h ≤ 10⁹", "1 ≤ piles[i] ≤ 10⁹"],
    starterCode: {
      javascript: `function minEatingSpeed(piles, h) {
  // Write your solution here
  
}

// Test cases
console.log(minEatingSpeed([3, 6, 7, 11], 8)); // Expected: 4
console.log(minEatingSpeed([30, 11, 23, 4, 20], 5)); // Expected: 30
console.log(minEatingSpeed([30, 11, 23, 4, 20], 6)); // Expected: 23`,
      python: `def minEatingSpeed(piles, h):
    # Write your solution here
    pass

# Test cases
print(minEatingSpeed([3, 6, 7, 11], 8))  # Expected: 4
print(minEatingSpeed([30, 11, 23, 4, 20], 5))  # Expected: 30
print(minEatingSpeed([30, 11, 23, 4, 20], 6))  # Expected: 23`,
      java: `public class Main {
    public static int minEatingSpeed(int[] piles, int h) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(minEatingSpeed(new int[]{3, 6, 7, 11}, 8)); // Expected: 4
        System.out.println(minEatingSpeed(new int[]{30, 11, 23, 4, 20}, 5)); // Expected: 30
        System.out.println(minEatingSpeed(new int[]{30, 11, 23, 4, 20}, 6)); // Expected: 23
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int minEatingSpeed(vector<int>& piles, int h) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> p1 = {3, 6, 7, 11};
    vector<int> p2 = {30, 11, 23, 4, 20};

    cout << minEatingSpeed(p1, 8) << endl; // Expected: 4
    cout << minEatingSpeed(p2, 5) << endl; // Expected: 30
    cout << minEatingSpeed(p2, 6) << endl; // Expected: 23

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "4\n30\n23",
      python: "4\n30\n23",
      java: "4\n30\n23",
      cpp: "4\n30\n23",
    },
  },

  "unique-paths": {
    id: "unique-paths",
    title: "Unique Paths",
    difficulty: "Medium",
    category: "Matrix • Dynamic Programming",
    description: {
      text: "There is a robot on an m x n grid. The robot is initially located at the top-left corner (grid[0][0]) and tries to move to the bottom-right corner (grid[m - 1][n - 1]).",
      notes: [
        "The robot can only move either down or right at any point in time.",
        "Return the number of possible unique paths that the robot can take to reach the bottom-right corner.",
      ],
    },
    examples: [
      { input: "m = 3, n = 7", output: "28" },
      { input: "m = 3, n = 2", output: "3" },
    ],
    constraints: ["1 ≤ m, n ≤ 100"],
    starterCode: {
      javascript: `function uniquePaths(m, n) {
  // Write your solution here
  
}

// Test cases
console.log(uniquePaths(3, 7)); // Expected: 28
console.log(uniquePaths(3, 2)); // Expected: 3`,
      python: `def uniquePaths(m, n):
    # Write your solution here
    pass

# Test cases
print(uniquePaths(3, 7))  # Expected: 28
print(uniquePaths(3, 2))  # Expected: 3`,
      java: `public class Main {
    public static int uniquePaths(int m, int n) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(uniquePaths(3, 7)); // Expected: 28
        System.out.println(uniquePaths(3, 2)); // Expected: 3
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int uniquePaths(int m, int n) {
    // Write your solution here
    
    return 0;
}

int main() {
    cout << uniquePaths(3, 7) << endl; // Expected: 28
    cout << uniquePaths(3, 2) << endl; // Expected: 3

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "28\n3",
      python: "28\n3",
      java: "28\n3",
      cpp: "28\n3",
    },
  },

  "word-break": {
    id: "word-break",
    title: "Word Break",
    difficulty: "Medium",
    category: "String • Dynamic Programming",
    description: {
      text: "Given a string s and a dictionary of strings wordDict, return true if s can be segmented into a space-separated sequence of one or more dictionary words.",
      notes: ["Note that the same word in the dictionary may be reused multiple times in the segmentation."],
    },
    examples: [
      { input: 's = "leetcode", wordDict = ["leet","code"]', output: "true" },
      { input: 's = "applepenapple", wordDict = ["apple","pen"]', output: "true" },
      { input: 's = "catsandog", wordDict = ["cats","dog","sand","and","cat"]', output: "false" },
    ],
    constraints: ["1 ≤ s.length ≤ 300", "1 ≤ wordDict.length ≤ 1000", "1 ≤ wordDict[i].length ≤ 20"],
    starterCode: {
      javascript: `function wordBreak(s, wordDict) {
  // Write your solution here
  
}

// Test cases
console.log(wordBreak("leetcode", ["leet", "code"])); // Expected: true
console.log(wordBreak("applepenapple", ["apple", "pen"])); // Expected: true
console.log(wordBreak("catsandog", ["cats", "dog", "sand", "and", "cat"])); // Expected: false`,
      python: `def wordBreak(s, wordDict):
    # Write your solution here
    pass

# Test cases
print(wordBreak("leetcode", ["leet", "code"]))  # Expected: True
print(wordBreak("applepenapple", ["apple", "pen"]))  # Expected: True
print(wordBreak("catsandog", ["cats", "dog", "sand", "and", "cat"]))  # Expected: False`,
      java: `import java.util.*;

public class Main {
    public static boolean wordBreak(String s, List<String> wordDict) {
        // Write your solution here
        
        return false;
    }

    public static void main(String[] args) {
        System.out.println(wordBreak("leetcode", Arrays.asList("leet", "code"))); // Expected: true
        System.out.println(wordBreak("applepenapple", Arrays.asList("apple", "pen"))); // Expected: true
        System.out.println(wordBreak("catsandog", Arrays.asList("cats", "dog", "sand", "and", "cat"))); // Expected: false
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

bool wordBreak(string s, vector<string>& wordDict) {
    // Write your solution here
    
    return false;
}

int main() {
    vector<string> d1 = {"leet", "code"};
    vector<string> d2 = {"apple", "pen"};
    vector<string> d3 = {"cats", "dog", "sand", "and", "cat"};

    cout << boolalpha;
    cout << wordBreak("leetcode", d1) << endl; // Expected: true
    cout << wordBreak("applepenapple", d2) << endl; // Expected: true
    cout << wordBreak("catsandog", d3) << endl; // Expected: false

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "true\ntrue\nfalse",
      python: "True\nTrue\nFalse",
      java: "true\ntrue\nfalse",
      cpp: "true\ntrue\nfalse",
    },
  },

  "median-of-two-sorted-arrays": {
    id: "median-of-two-sorted-arrays",
    title: "Median of Two Sorted Arrays",
    difficulty: "Hard",
    category: "Array • Binary Search",
    description: {
      text: "Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays.",
      notes: ["The overall run time complexity should be O(log (m+n))."],
    },
    examples: [
      { input: "nums1 = [1,3], nums2 = [2]", output: "2.0" },
      { input: "nums1 = [1,2], nums2 = [3,4]", output: "2.5" },
    ],
    constraints: ["0 ≤ m, n ≤ 1000", "1 ≤ m + n ≤ 2000"],
    starterCode: {
      javascript: `function findMedianSortedArrays(nums1, nums2) {
  // Write your solution here
  
}

// Test cases
console.log(findMedianSortedArrays([1, 3], [2]).toFixed(1)); // Expected: 2.0
console.log(findMedianSortedArrays([1, 2], [3, 4]).toFixed(1)); // Expected: 2.5`,
      python: `def findMedianSortedArrays(nums1, nums2):
    # Write your solution here
    pass

# Test cases
print(f"{findMedianSortedArrays([1, 3], [2]):.1f}")  # Expected: 2.0
print(f"{findMedianSortedArrays([1, 2], [3, 4]):.1f}")  # Expected: 2.5`,
      java: `import java.util.*;

public class Main {
    public static double findMedianSortedArrays(int[] nums1, int[] nums2) {
        // Write your solution here
        
        return 0.0;
    }

    public static void main(String[] args) {
        System.out.printf(Locale.US, "%.1f%n", findMedianSortedArrays(new int[]{1, 3}, new int[]{2}));
        System.out.printf(Locale.US, "%.1f%n", findMedianSortedArrays(new int[]{1, 2}, new int[]{3, 4}));
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {
    // Write your solution here
    
    return 0.0;
}

int main() {
    vector<int> a1 = {1, 3}, b1 = {2};
    vector<int> a2 = {1, 2}, b2 = {3, 4};

    cout << fixed << setprecision(1);
    cout << findMedianSortedArrays(a1, b1) << endl; // Expected: 2.0
    cout << findMedianSortedArrays(a2, b2) << endl; // Expected: 2.5

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "2.0\n2.5",
      python: "2.0\n2.5",
      java: "2.0\n2.5",
      cpp: "2.0\n2.5",
    },
  },

  "edit-distance": {
    id: "edit-distance",
    title: "Edit Distance",
    difficulty: "Hard",
    category: "String • Dynamic Programming",
    description: {
      text: "Given two strings word1 and word2, return the minimum number of operations required to convert word1 to word2.",
      notes: [
        "You have the following three operations permitted on a word: Insert a character, Delete a character, or Replace a character.",
      ],
    },
    examples: [
      { input: 'word1 = "horse", word2 = "ros"', output: "3" },
      { input: 'word1 = "intention", word2 = "execution"', output: "5" },
    ],
    constraints: ["0 ≤ word1.length, word2.length ≤ 500"],
    starterCode: {
      javascript: `function minDistance(word1, word2) {
  // Write your solution here
  
}

// Test cases
console.log(minDistance("horse", "ros")); // Expected: 3
console.log(minDistance("intention", "execution")); // Expected: 5`,
      python: `def minDistance(word1, word2):
    # Write your solution here
    pass

# Test cases
print(minDistance("horse", "ros"))  # Expected: 3
print(minDistance("intention", "execution"))  # Expected: 5`,
      java: `public class Main {
    public static int minDistance(String word1, String word2) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(minDistance("horse", "ros")); // Expected: 3
        System.out.println(minDistance("intention", "execution")); // Expected: 5
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int minDistance(string word1, string word2) {
    // Write your solution here
    
    return 0;
}

int main() {
    cout << minDistance("horse", "ros") << endl; // Expected: 3
    cout << minDistance("intention", "execution") << endl; // Expected: 5

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "3\n5",
      python: "3\n5",
      java: "3\n5",
      cpp: "3\n5",
    },
  },

  "longest-valid-parentheses": {
    id: "longest-valid-parentheses",
    title: "Longest Valid Parentheses",
    difficulty: "Hard",
    category: "String • Stack • Dynamic Programming",
    description: {
      text: "Given a string containing just the characters '(' and ')', return the length of the longest valid (well-formed) parentheses substring.",
      notes: [],
    },
    examples: [
      { input: 's = "(()"', output: "2" },
      { input: 's = ")()())"', output: "4" },
      { input: 's = ""', output: "0" },
    ],
    constraints: ["0 ≤ s.length ≤ 3 * 10⁴", "s[i] is '(' or ')'"],
    starterCode: {
      javascript: `function longestValidParentheses(s) {
  // Write your solution here
  
}

// Test cases
console.log(longestValidParentheses("(()")); // Expected: 2
console.log(longestValidParentheses(")()())")); // Expected: 4
console.log(longestValidParentheses("")); // Expected: 0`,
      python: `def longestValidParentheses(s):
    # Write your solution here
    pass

# Test cases
print(longestValidParentheses("(()"))  # Expected: 2
print(longestValidParentheses(")()())"))  # Expected: 4
print(longestValidParentheses(""))  # Expected: 0`,
      java: `public class Main {
    public static int longestValidParentheses(String s) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(longestValidParentheses("(()")); // Expected: 2
        System.out.println(longestValidParentheses(")()())")); // Expected: 4
        System.out.println(longestValidParentheses("")); // Expected: 0
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int longestValidParentheses(string s) {
    // Write your solution here
    
    return 0;
}

int main() {
    cout << longestValidParentheses("(()") << endl; // Expected: 2
    cout << longestValidParentheses(")()())") << endl; // Expected: 4
    cout << longestValidParentheses("") << endl; // Expected: 0

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "2\n4\n0",
      python: "2\n4\n0",
      java: "2\n4\n0",
      cpp: "2\n4\n0",
    },
  },

  "sliding-window-maximum": {
    id: "sliding-window-maximum",
    title: "Sliding Window Maximum",
    difficulty: "Hard",
    category: "Array • Monotonic Queue",
    description: {
      text: "You are given an array of integers nums, and there is a sliding window of size k which is moving from the very left of the array to the very right.",
      notes: [
        "You can only see the k numbers in the window. Each time the sliding window moves right by one position.",
        "Return the max sliding window.",
      ],
    },
    examples: [
      { input: "nums = [1,3,-1,-3,5,3,6,7], k = 3", output: "[3,3,5,5,6,7]" },
      { input: "nums = [1], k = 1", output: "[1]" },
    ],
    constraints: ["1 ≤ nums.length ≤ 10⁵", "-10⁴ ≤ nums[i] ≤ 10⁴", "1 ≤ k ≤ nums.length"],
    starterCode: {
      javascript: `function maxSlidingWindow(nums, k) {
  // Write your solution here
  
}

// Test cases
console.log(maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3)); // Expected: [3,3,5,5,6,7]
console.log(maxSlidingWindow([1], 1)); // Expected: [1]`,
      python: `def maxSlidingWindow(nums, k):
    # Write your solution here
    pass

# Test cases
print(maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3))  # Expected: [3, 3, 5, 5, 6, 7]
print(maxSlidingWindow([1], 1))  # Expected: [1]`,
      java: `import java.util.*;

public class Main {
    public static int[] maxSlidingWindow(int[] nums, int k) {
        // Write your solution here
        
        return new int[0];
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(maxSlidingWindow(new int[]{1, 3, -1, -3, 5, 3, 6, 7}, 3)));
        System.out.println(Arrays.toString(maxSlidingWindow(new int[]{1}, 1)));
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

vector<int> maxSlidingWindow(vector<int>& nums, int k) {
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
    vector<int> t1 = {1, 3, -1, -3, 5, 3, 6, 7};
    vector<int> t2 = {1};

    printVector(maxSlidingWindow(t1, 3));
    cout << endl;
    printVector(maxSlidingWindow(t2, 1));

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "[3,3,5,5,6,7]\n[1]",
      python: "[3, 3, 5, 5, 6, 7]\n[1]",
      java: "[3, 3, 5, 5, 6, 7]\n[1]",
      cpp: "[3, 3, 5, 5, 6, 7]\n[1]",
    },
  },

  "minimum-window-substring": {
    id: "minimum-window-substring",
    title: "Minimum Window Substring",
    difficulty: "Hard",
    category: "String • Sliding Window",
    description: {
      text: "Given two strings s and t of lengths m and n respectively, return the minimum window substring of s such that every character in t (including duplicates) is included in the window.",
      notes: ["If there is no such substring, return the empty string \"\"."],
    },
    examples: [
      { input: 's = "ADOBECODEBANC", t = "ABC"', output: '"BANC"' },
      { input: 's = "a", t = "a"', output: '"a"' },
      { input: 's = "a", t = "aa"', output: '""' },
    ],
    constraints: ["1 ≤ s.length, t.length ≤ 10⁵", "s and t consist of uppercase and lowercase English letters"],
    starterCode: {
      javascript: `function minWindow(s, t) {
  // Write your solution here
  
}

// Test cases
console.log(minWindow("ADOBECODEBANC", "ABC")); // Expected: "BANC"
console.log(minWindow("a", "a")); // Expected: "a"
console.log(minWindow("a", "aa")); // Expected: ""`,
      python: `def minWindow(s, t):
    # Write your solution here
    pass

# Test cases
print(minWindow("ADOBECODEBANC", "ABC"))  # Expected: "BANC"
print(minWindow("a", "a"))  # Expected: "a"
print(minWindow("a", "aa"))  # Expected: ""`,
      java: `public class Main {
    public static String minWindow(String s, String t) {
        // Write your solution here
        
        return "";
    }

    public static void main(String[] args) {
        System.out.println(minWindow("ADOBECODEBANC", "ABC")); // Expected: BANC
        System.out.println(minWindow("a", "a")); // Expected: a
        System.out.println(minWindow("a", "aa")); // Expected: ""
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

string minWindow(string s, string t) {
    // Write your solution here
    
    return "";
}

int main() {
    cout << minWindow("ADOBECODEBANC", "ABC") << endl; // Expected: BANC
    cout << minWindow("a", "a") << endl; // Expected: a
    cout << minWindow("a", "aa") << endl; // Expected: ""

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "BANC\na\n",
      python: "BANC\na\n",
      java: "BANC\na\n",
      cpp: "BANC\na\n",
    },
  },

  "word-ladder": {
    id: "word-ladder",
    title: "Word Ladder",
    difficulty: "Hard",
    category: "Graph • Breadth-First Search",
    description: {
      text: "A transformation sequence from word beginWord to word endWord using a dictionary wordList is a sequence of words beginWord -> s1 -> s2 -> ... -> sk such that every adjacent pair of words differs by a single letter.",
      notes: [
        "Given two words, beginWord and endWord, and a dictionary wordList, return the number of words in the shortest transformation sequence from beginWord to endWord, or 0 if no such sequence exists.",
      ],
    },
    examples: [
      {
        input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]',
        output: "5",
        explanation: 'One shortest transformation sequence is "hit" -> "hot" -> "dot" -> "dog" -> "cog".',
      },
      {
        input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log"]',
        output: "0",
      },
    ],
    constraints: ["1 ≤ beginWord.length ≤ 10", "1 ≤ wordList.length ≤ 5000"],
    starterCode: {
      javascript: `function ladderLength(beginWord, endWord, wordList) {
  // Write your solution here
  
}

// Test cases
console.log(ladderLength("hit", "cog", ["hot","dot","dog","lot","log","cog"])); // Expected: 5
console.log(ladderLength("hit", "cog", ["hot","dot","dog","lot","log"])); // Expected: 0`,
      python: `def ladderLength(beginWord, endWord, wordList):
    # Write your solution here
    pass

# Test cases
print(ladderLength("hit", "cog", ["hot","dot","dog","lot","log","cog"]))  # Expected: 5
print(ladderLength("hit", "cog", ["hot","dot","dog","lot","log"]))  # Expected: 0`,
      java: `import java.util.*;

public class Main {
    public static int ladderLength(String beginWord, String endWord, List<String> wordList) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(ladderLength("hit", "cog", Arrays.asList("hot","dot","dog","lot","log","cog")));
        System.out.println(ladderLength("hit", "cog", Arrays.asList("hot","dot","dog","lot","log")));
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int ladderLength(string beginWord, string endWord, vector<string>& wordList) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<string> list1 = {"hot","dot","dog","lot","log","cog"};
    vector<string> list2 = {"hot","dot","dog","lot","log"};

    cout << ladderLength("hit", "cog", list1) << endl; // Expected: 5
    cout << ladderLength("hit", "cog", list2) << endl; // Expected: 0

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "5\n0",
      python: "5\n0",
      java: "5\n0",
      cpp: "5\n0",
    },
  },

  "largest-rectangle-in-histogram": {
    id: "largest-rectangle-in-histogram",
    title: "Largest Rectangle in Histogram",
    difficulty: "Hard",
    category: "Array • Monotonic Stack",
    description: {
      text: "Given an array of integers heights representing the histogram's bar height where the width of each bar is 1, return the area of the largest rectangle in the histogram.",
      notes: [],
    },
    examples: [
      { input: "heights = [2,1,5,6,2,3]", output: "10" },
      { input: "heights = [2,4]", output: "4" },
    ],
    constraints: ["1 ≤ heights.length ≤ 10⁵", "0 ≤ heights[i] ≤ 10⁴"],
    starterCode: {
      javascript: `function largestRectangleArea(heights) {
  // Write your solution here
  
}

// Test cases
console.log(largestRectangleArea([2, 1, 5, 6, 2, 3])); // Expected: 10
console.log(largestRectangleArea([2, 4])); // Expected: 4`,
      python: `def largestRectangleArea(heights):
    # Write your solution here
    pass

# Test cases
print(largestRectangleArea([2, 1, 5, 6, 2, 3]))  # Expected: 10
print(largestRectangleArea([2, 4]))  # Expected: 4`,
      java: `public class Main {
    public static int largestRectangleArea(int[] heights) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(largestRectangleArea(new int[]{2, 1, 5, 6, 2, 3})); // Expected: 10
        System.out.println(largestRectangleArea(new int[]{2, 4})); // Expected: 4
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int largestRectangleArea(vector<int>& heights) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> t1 = {2, 1, 5, 6, 2, 3};
    vector<int> t2 = {2, 4};

    cout << largestRectangleArea(t1) << endl; // Expected: 10
    cout << largestRectangleArea(t2) << endl; // Expected: 4

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "10\n4",
      python: "10\n4",
      java: "10\n4",
      cpp: "10\n4",
    },
  },

  "burst-balloons": {
    id: "burst-balloons",
    title: "Burst Balloons",
    difficulty: "Hard",
    category: "Array • Dynamic Programming",
    description: {
      text: "You are given n balloons, indexed from 0 to n - 1. Each balloon is painted with a number on it represented by an array nums. You are asked to burst all the balloons.",
      notes: [
        "If you burst the ith balloon, you will get nums[i - 1] * nums[i] * nums[i + 1] coins. If i - 1 or i + 1 goes out of bounds of the array, then treat it as if there is a balloon with a 1 painted on it.",
        "Return the maximum coins you can collect by bursting the balloons wisely.",
      ],
    },
    examples: [
      { input: "nums = [3,1,5,8]", output: "167" },
      { input: "nums = [1,5]", output: "10" },
    ],
    constraints: ["n == nums.length", "1 ≤ n ≤ 300", "0 ≤ nums[i] ≤ 100"],
    starterCode: {
      javascript: `function maxCoins(nums) {
  // Write your solution here
  
}

// Test cases
console.log(maxCoins([3, 1, 5, 8])); // Expected: 167
console.log(maxCoins([1, 5])); // Expected: 10`,
      python: `def maxCoins(nums):
    # Write your solution here
    pass

# Test cases
print(maxCoins([3, 1, 5, 8]))  # Expected: 167
print(maxCoins([1, 5]))  # Expected: 10`,
      java: `public class Main {
    public static int maxCoins(int[] nums) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(maxCoins(new int[]{3, 1, 5, 8})); // Expected: 167
        System.out.println(maxCoins(new int[]{1, 5})); // Expected: 10
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int maxCoins(vector<int>& nums) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> t1 = {3, 1, 5, 8};
    vector<int> t2 = {1, 5};

    cout << maxCoins(t1) << endl; // Expected: 167
    cout << maxCoins(t2) << endl; // Expected: 10

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "167\n10",
      python: "167\n10",
      java: "167\n10",
      cpp: "167\n10",
    },
  },

  "n-queens-ii": {
    id: "n-queens-ii",
    title: "N-Queens II",
    difficulty: "Hard",
    category: "Backtracking",
    description: {
      text: "The n-queens puzzle is the problem of placing n queens on an n x n chessboard such that no two queens attack each other.",
      notes: ["Given an integer n, return the number of distinct solutions to the n-queens puzzle."],
    },
    examples: [
      { input: "n = 4", output: "2" },
      { input: "n = 1", output: "1" },
    ],
    constraints: ["1 ≤ n ≤ 9"],
    starterCode: {
      javascript: `function totalNQueens(n) {
  // Write your solution here
  
}

// Test cases
console.log(totalNQueens(4)); // Expected: 2
console.log(totalNQueens(1)); // Expected: 1`,
      python: `def totalNQueens(n):
    # Write your solution here
    pass

# Test cases
print(totalNQueens(4))  # Expected: 2
print(totalNQueens(1))  # Expected: 1`,
      java: `public class Main {
    public static int totalNQueens(int n) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(totalNQueens(4)); // Expected: 2
        System.out.println(totalNQueens(1)); // Expected: 1
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int totalNQueens(int n) {
    // Write your solution here
    
    return 0;
}

int main() {
    cout << totalNQueens(4) << endl; // Expected: 2
    cout << totalNQueens(1) << endl; // Expected: 1

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "2\n1",
      python: "2\n1",
      java: "2\n1",
      cpp: "2\n1",
    },
  },

  "candy": {
    id: "candy",
    title: "Candy",
    difficulty: "Hard",
    category: "Array • Greedy",
    description: {
      text: "There are n children standing in a line. Each child is assigned a rating value given in the integer array ratings.",
      notes: [
        "Each child must have at least one candy, and children with a higher rating get more candies than their neighbors.",
        "Return the minimum number of candies you need to have to distribute the candies to the children.",
      ],
    },
    examples: [
      { input: "ratings = [1,0,2]", output: "5", explanation: "Allocate [2,1,2] candies." },
      { input: "ratings = [1,2,2]", output: "4", explanation: "Allocate [1,2,1] candies." },
    ],
    constraints: ["n == ratings.length", "1 ≤ n ≤ 2 * 10⁴", "0 ≤ ratings[i] ≤ 2 * 10⁴"],
    starterCode: {
      javascript: `function candy(ratings) {
  // Write your solution here
  
}

// Test cases
console.log(candy([1, 0, 2])); // Expected: 5
console.log(candy([1, 2, 2])); // Expected: 4`,
      python: `def candy(ratings):
    # Write your solution here
    pass

# Test cases
print(candy([1, 0, 2]))  # Expected: 5
print(candy([1, 2, 2]))  # Expected: 4`,
      java: `public class Main {
    public static int candy(int[] ratings) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(candy(new int[]{1, 0, 2})); // Expected: 5
        System.out.println(candy(new int[]{1, 2, 2})); // Expected: 4
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int candy(vector<int>& ratings) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> t1 = {1, 0, 2};
    vector<int> t2 = {1, 2, 2};

    cout << candy(t1) << endl; // Expected: 5
    cout << candy(t2) << endl; // Expected: 4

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
};
