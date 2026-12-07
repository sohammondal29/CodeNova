export const PROBLEMS_4 = {
  "house-robber-ii": {
    id: "house-robber-ii",
    title: "House Robber II",
    difficulty: "Medium",
    category: "Dynamic Programming",
    description: {
      text: "You are a professional robber planning to rob houses along a street arranged in a circle. That means the first house is the neighbor of the last one.",
      notes: ["Given an integer array nums representing the amount of money of each house, return the maximum amount of money you can rob tonight without alerting the police."],
    },
    examples: [
      { input: "nums = [2,3,2]", output: "3" },
      { input: "nums = [1,2,3,1]", output: "4" },
      { input: "nums = [1,2,3]", output: "3" },
    ],
    constraints: ["1 ≤ nums.length ≤ 100", "0 ≤ nums[i] ≤ 1000"],
    starterCode: {
      javascript: `function robII(nums) {
  // Write your solution here
  
}

// Test cases
console.log(robII([2, 3, 2])); // Expected: 3
console.log(robII([1, 2, 3, 1])); // Expected: 4
console.log(robII([1, 2, 3])); // Expected: 3`,
      python: `def robII(nums):
    # Write your solution here
    pass

# Test cases
print(robII([2, 3, 2]))  # Expected: 3
print(robII([1, 2, 3, 1]))  # Expected: 4
print(robII([1, 2, 3]))  # Expected: 3`,
      java: `public class Main {
    public static int robII(int[] nums) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(robII(new int[]{2, 3, 2})); // Expected: 3
        System.out.println(robII(new int[]{1, 2, 3, 1})); // Expected: 4
        System.out.println(robII(new int[]{1, 2, 3})); // Expected: 3
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int robII(vector<int>& nums) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> t1 = {2, 3, 2};
    vector<int> t2 = {1, 2, 3, 1};
    vector<int> t3 = {1, 2, 3};

    cout << robII(t1) << endl; // Expected: 3
    cout << robII(t2) << endl; // Expected: 4
    cout << robII(t3) << endl; // Expected: 3

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "3\n4\n3",
      python: "3\n4\n3",
      java: "3\n4\n3",
      cpp: "3\n4\n3",
    },
  },

  "decode-ways": {
    id: "decode-ways",
    title: "Decode Ways",
    difficulty: "Medium",
    category: "String • Dynamic Programming",
    description: {
      text: "A message containing letters from A-Z can be encoded into numbers using the mapping 'A' -> \"1\", 'B' -> \"2\", ..., 'Z' -> \"26\".",
      notes: ["Given a string s containing only digits, return the number of ways to decode it."],
    },
    examples: [
      { input: 's = "12"', output: "2" },
      { input: 's = "226"', output: "3" },
      { input: 's = "06"', output: "0" },
    ],
    constraints: ["1 ≤ s.length ≤ 100", "s contains only digits and may contain leading zero(s)"],
    starterCode: {
      javascript: `function numDecodings(s) {
  // Write your solution here
  
}

// Test cases
console.log(numDecodings("12")); // Expected: 2
console.log(numDecodings("226")); // Expected: 3
console.log(numDecodings("06")); // Expected: 0`,
      python: `def numDecodings(s):
    # Write your solution here
    pass

# Test cases
print(numDecodings("12"))  # Expected: 2
print(numDecodings("226"))  # Expected: 3
print(numDecodings("06"))  # Expected: 0`,
      java: `public class Main {
    public static int numDecodings(String s) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(numDecodings("12")); // Expected: 2
        System.out.println(numDecodings("226")); // Expected: 3
        System.out.println(numDecodings("06")); // Expected: 0
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int numDecodings(string s) {
    // Write your solution here
    
    return 0;
}

int main() {
    cout << numDecodings("12") << endl; // Expected: 2
    cout << numDecodings("226") << endl; // Expected: 3
    cout << numDecodings("06") << endl; // Expected: 0

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "2\n3\n0",
      python: "2\n3\n0",
      java: "2\n3\n0",
      cpp: "2\n3\n0",
    },
  },

  "longest-common-subsequence": {
    id: "longest-common-subsequence",
    title: "Longest Common Subsequence",
    difficulty: "Medium",
    category: "String • Dynamic Programming",
    description: {
      text: "Given two strings text1 and text2, return the length of their longest common subsequence. If there is no common subsequence, return 0.",
      notes: ["A subsequence of a string is a new string generated from the original string with some characters deleted without changing the relative order of the remaining characters."],
    },
    examples: [
      { input: 'text1 = "abcde", text2 = "ace"', output: "3" },
      { input: 'text1 = "abc", text2 = "abc"', output: "3" },
      { input: 'text1 = "abc", text2 = "def"', output: "0" },
    ],
    constraints: ["1 ≤ text1.length, text2.length ≤ 1000", "text1 and text2 consist of only lowercase English characters"],
    starterCode: {
      javascript: `function longestCommonSubsequence(text1, text2) {
  // Write your solution here
  
}

// Test cases
console.log(longestCommonSubsequence("abcde", "ace")); // Expected: 3
console.log(longestCommonSubsequence("abc", "abc")); // Expected: 3
console.log(longestCommonSubsequence("abc", "def")); // Expected: 0`,
      python: `def longestCommonSubsequence(text1, text2):
    # Write your solution here
    pass

# Test cases
print(longestCommonSubsequence("abcde", "ace"))  # Expected: 3
print(longestCommonSubsequence("abc", "abc"))  # Expected: 3
print(longestCommonSubsequence("abc", "def"))  # Expected: 0`,
      java: `public class Main {
    public static int longestCommonSubsequence(String text1, String text2) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(longestCommonSubsequence("abcde", "ace")); // Expected: 3
        System.out.println(longestCommonSubsequence("abc", "abc")); // Expected: 3
        System.out.println(longestCommonSubsequence("abc", "def")); // Expected: 0
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int longestCommonSubsequence(string text1, string text2) {
    // Write your solution here
    
    return 0;
}

int main() {
    cout << longestCommonSubsequence("abcde", "ace") << endl; // Expected: 3
    cout << longestCommonSubsequence("abc", "abc") << endl; // Expected: 3
    cout << longestCommonSubsequence("abc", "def") << endl; // Expected: 0

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "3\n3\n0",
      python: "3\n3\n0",
      java: "3\n3\n0",
      cpp: "3\n3\n0",
    },
  },

  "partition-equal-subset-sum": {
    id: "partition-equal-subset-sum",
    title: "Partition Equal Subset Sum",
    difficulty: "Medium",
    category: "Array • Dynamic Programming",
    description: {
      text: "Given an integer array nums, return true if you can partition the array into two subsets such that the sum of the elements in both subsets is equal or false otherwise.",
      notes: [],
    },
    examples: [
      { input: "nums = [1,5,11,5]", output: "true" },
      { input: "nums = [1,2,3,5]", output: "false" },
    ],
    constraints: ["1 ≤ nums.length ≤ 200", "1 ≤ nums[i] ≤ 100"],
    starterCode: {
      javascript: `function canPartition(nums) {
  // Write your solution here
  
}

// Test cases
console.log(canPartition([1, 5, 11, 5])); // Expected: true
console.log(canPartition([1, 2, 3, 5])); // Expected: false`,
      python: `def canPartition(nums):
    # Write your solution here
    pass

# Test cases
print(canPartition([1, 5, 11, 5]))  # Expected: True
print(canPartition([1, 2, 3, 5]))  # Expected: False`,
      java: `public class Main {
    public static boolean canPartition(int[] nums) {
        // Write your solution here
        
        return false;
    }

    public static void main(String[] args) {
        System.out.println(canPartition(new int[]{1, 5, 11, 5})); // Expected: true
        System.out.println(canPartition(new int[]{1, 2, 3, 5})); // Expected: false
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

bool canPartition(vector<int>& nums) {
    // Write your solution here
    
    return false;
}

int main() {
    vector<int> t1 = {1, 5, 11, 5};
    vector<int> t2 = {1, 2, 3, 5};

    cout << boolalpha;
    cout << canPartition(t1) << endl; // Expected: true
    cout << canPartition(t2) << endl; // Expected: false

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

  "coin-change-ii": {
    id: "coin-change-ii",
    title: "Coin Change II",
    difficulty: "Medium",
    category: "Dynamic Programming",
    description: {
      text: "You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money.",
      notes: ["Return the number of combinations that make up that amount. If that amount of money cannot be made up by any combination of the coins, return 0."],
    },
    examples: [
      { input: "amount = 5, coins = [1,2,5]", output: "4" },
      { input: "amount = 3, coins = [2]", output: "0" },
      { input: "amount = 10, coins = [10]", output: "1" },
    ],
    constraints: ["1 ≤ coins.length ≤ 300", "1 ≤ coins[i] ≤ 5000", "0 ≤ amount ≤ 5000"],
    starterCode: {
      javascript: `function change(amount, coins) {
  // Write your solution here
  
}

// Test cases
console.log(change(5, [1, 2, 5])); // Expected: 4
console.log(change(3, [2])); // Expected: 0
console.log(change(10, [10])); // Expected: 1`,
      python: `def change(amount, coins):
    # Write your solution here
    pass

# Test cases
print(change(5, [1, 2, 5]))  # Expected: 4
print(change(3, [2]))  # Expected: 0
print(change(10, [10]))  # Expected: 1`,
      java: `public class Main {
    public static int change(int amount, int[] coins) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(change(5, new int[]{1, 2, 5})); // Expected: 4
        System.out.println(change(3, new int[]{2})); // Expected: 0
        System.out.println(change(10, new int[]{10})); // Expected: 1
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int change(int amount, vector<int>& coins) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> c1 = {1, 2, 5};
    vector<int> c2 = {2};
    vector<int> c3 = {10};

    cout << change(5, c1) << endl; // Expected: 4
    cout << change(3, c2) << endl; // Expected: 0
    cout << change(10, c3) << endl; // Expected: 1

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "4\n0\n1",
      python: "4\n0\n1",
      java: "4\n0\n1",
      cpp: "4\n0\n1",
    },
  },

  "minimum-path-sum": {
    id: "minimum-path-sum",
    title: "Minimum Path Sum",
    difficulty: "Medium",
    category: "Matrix • Dynamic Programming",
    description: {
      text: "Given an m x n grid filled with non-negative numbers, find a path from top left to bottom right, which minimizes the sum of all numbers along its path.",
      notes: ["Note: You can only move either down or right at any point in time."],
    },
    examples: [
      { input: "grid = [[1,3,1],[1,5,1],[4,2,1]]", output: "7" },
      { input: "grid = [[1,2,3],[4,5,6]]", output: "12" },
    ],
    constraints: ["m == grid.length", "n == grid[i].length", "1 ≤ m, n ≤ 200", "0 ≤ grid[i][j] ≤ 200"],
    starterCode: {
      javascript: `function minPathSum(grid) {
  // Write your solution here
  
}

// Test cases
console.log(minPathSum([[1,3,1],[1,5,1],[4,2,1]])); // Expected: 7
console.log(minPathSum([[1,2,3],[4,5,6]])); // Expected: 12`,
      python: `def minPathSum(grid):
    # Write your solution here
    pass

# Test cases
print(minPathSum([[1,3,1],[1,5,1],[4,2,1]]))  # Expected: 7
print(minPathSum([[1,2,3],[4,5,6]]))  # Expected: 12`,
      java: `public class Main {
    public static int minPathSum(int[][] grid) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(minPathSum(new int[][]{{1,3,1},{1,5,1},{4,2,1}})); // Expected: 7
        System.out.println(minPathSum(new int[][]{{1,2,3},{4,5,6}})); // Expected: 12
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int minPathSum(vector<vector<int>>& grid) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<vector<int>> g1 = {{1,3,1},{1,5,1},{4,2,1}};
    vector<vector<int>> g2 = {{1,2,3},{4,5,6}};

    cout << minPathSum(g1) << endl; // Expected: 7
    cout << minPathSum(g2) << endl; // Expected: 12

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "7\n12",
      python: "7\n12",
      java: "7\n12",
      cpp: "7\n12",
    },
  },

  "unique-paths-ii": {
    id: "unique-paths-ii",
    title: "Unique Paths II",
    difficulty: "Medium",
    category: "Matrix • Dynamic Programming",
    description: {
      text: "You are given an m x n integer array obstacleGrid. There is a robot initially located at the top-left corner and tries to move to the bottom-right corner.",
      notes: [
        "An obstacle and space are marked as 1 or 0 respectively in obstacleGrid.",
        "Return the number of possible unique paths that the robot can take to reach the bottom-right corner.",
      ],
    },
    examples: [
      { input: "obstacleGrid = [[0,0,0],[0,1,0],[0,0,0]]", output: "2" },
      { input: "obstacleGrid = [[0,1],[0,0]]", output: "1" },
    ],
    constraints: ["m == obstacleGrid.length", "n == obstacleGrid[i].length", "1 ≤ m, n ≤ 100"],
    starterCode: {
      javascript: `function uniquePathsWithObstacles(obstacleGrid) {
  // Write your solution here
  
}

// Test cases
console.log(uniquePathsWithObstacles([[0,0,0],[0,1,0],[0,0,0]])); // Expected: 2
console.log(uniquePathsWithObstacles([[0,1],[0,0]])); // Expected: 1`,
      python: `def uniquePathsWithObstacles(obstacleGrid):
    # Write your solution here
    pass

# Test cases
print(uniquePathsWithObstacles([[0,0,0],[0,1,0],[0,0,0]]))  # Expected: 2
print(uniquePathsWithObstacles([[0,1],[0,0]]))  # Expected: 1`,
      java: `public class Main {
    public static int uniquePathsWithObstacles(int[][] obstacleGrid) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(uniquePathsWithObstacles(new int[][]{{0,0,0},{0,1,0},{0,0,0}})); // Expected: 2
        System.out.println(uniquePathsWithObstacles(new int[][]{{0,1},{0,0}})); // Expected: 1
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int uniquePathsWithObstacles(vector<vector<int>>& obstacleGrid) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<vector<int>> g1 = {{0,0,0},{0,1,0},{0,0,0}};
    vector<vector<int>> g2 = {{0,1},{0,0}};

    cout << uniquePathsWithObstacles(g1) << endl; // Expected: 2
    cout << uniquePathsWithObstacles(g2) << endl; // Expected: 1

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

  "course-schedule": {
    id: "course-schedule",
    title: "Course Schedule",
    difficulty: "Medium",
    category: "Graph • Topological Sort",
    description: {
      text: "There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1. You are given an array prerequisites where prerequisites[i] = [ai, bi] indicates that you must take course bi first if you want to take course ai.",
      notes: ["Return true if you can finish all courses. Otherwise, return false."],
    },
    examples: [
      { input: "numCourses = 2, prerequisites = [[1,0]]", output: "true" },
      { input: "numCourses = 2, prerequisites = [[1,0],[0,1]]", output: "false" },
    ],
    constraints: ["1 ≤ numCourses ≤ 2000", "0 ≤ prerequisites.length ≤ 5000"],
    starterCode: {
      javascript: `function canFinish(numCourses, prerequisites) {
  // Write your solution here
  
}

// Test cases
console.log(canFinish(2, [[1, 0]])); // Expected: true
console.log(canFinish(2, [[1, 0], [0, 1]])); // Expected: false`,
      python: `def canFinish(numCourses, prerequisites):
    # Write your solution here
    pass

# Test cases
print(canFinish(2, [[1, 0]]))  # Expected: True
print(canFinish(2, [[1, 0], [0, 1]]))  # Expected: False`,
      java: `public class Main {
    public static boolean canFinish(int numCourses, int[][] prerequisites) {
        // Write your solution here
        
        return false;
    }

    public static void main(String[] args) {
        System.out.println(canFinish(2, new int[][]{{1, 0}})); // Expected: true
        System.out.println(canFinish(2, new int[][]{{1, 0}, {0, 1}})); // Expected: false
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {
    // Write your solution here
    
    return false;
}

int main() {
    vector<vector<int>> p1 = {{1, 0}};
    vector<vector<int>> p2 = {{1, 0}, {0, 1}};

    cout << boolalpha;
    cout << canFinish(2, p1) << endl; // Expected: true
    cout << canFinish(2, p2) << endl; // Expected: false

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

  "rotting-oranges": {
    id: "rotting-oranges",
    title: "Rotting Oranges",
    difficulty: "Medium",
    category: "Graph • Breadth-First Search",
    description: {
      text: "You are given an m x n grid where each cell can have one of three values: 0 representing an empty cell, 1 representing a fresh orange, or 2 representing a rotten orange.",
      notes: [
        "Every minute, any fresh orange that is 4-directionally adjacent to a rotten orange becomes rotten.",
        "Return the minimum number of minutes that must elapse until no cell has a fresh orange. If this is impossible, return -1.",
      ],
    },
    examples: [
      { input: "grid = [[2,1,1],[1,1,0],[0,1,1]]", output: "4" },
      { input: "grid = [[2,1,1],[0,1,1],[1,0,1]]", output: "-1" },
      { input: "grid = [[0,2]]", output: "0" },
    ],
    constraints: ["m == grid.length", "n == grid[i].length", "1 ≤ m, n ≤ 10"],
    starterCode: {
      javascript: `function orangesRotting(grid) {
  // Write your solution here
  
}

// Test cases
console.log(orangesRotting([[2,1,1],[1,1,0],[0,1,1]])); // Expected: 4
console.log(orangesRotting([[2,1,1],[0,1,1],[1,0,1]])); // Expected: -1
console.log(orangesRotting([[0,2]])); // Expected: 0`,
      python: `def orangesRotting(grid):
    # Write your solution here
    pass

# Test cases
print(orangesRotting([[2,1,1],[1,1,0],[0,1,1]]))  # Expected: 4
print(orangesRotting([[2,1,1],[0,1,1],[1,0,1]]))  # Expected: -1
print(orangesRotting([[0,2]]))  # Expected: 0`,
      java: `public class Main {
    public static int orangesRotting(int[][] grid) {
        // Write your solution here
        
        return -1;
    }

    public static void main(String[] args) {
        System.out.println(orangesRotting(new int[][]{{2,1,1},{1,1,0},{0,1,1}})); // Expected: 4
        System.out.println(orangesRotting(new int[][]{{2,1,1},{0,1,1},{1,0,1}})); // Expected: -1
        System.out.println(orangesRotting(new int[][]{{0,2}})); // Expected: 0
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int orangesRotting(vector<vector<int>>& grid) {
    // Write your solution here
    
    return -1;
}

int main() {
    vector<vector<int>> g1 = {{2,1,1},{1,1,0},{0,1,1}};
    vector<vector<int>> g2 = {{2,1,1},{0,1,1},{1,0,1}};
    vector<vector<int>> g3 = {{0,2}};

    cout << orangesRotting(g1) << endl; // Expected: 4
    cout << orangesRotting(g2) << endl; // Expected: -1
    cout << orangesRotting(g3) << endl; // Expected: 0

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "4\n-1\n0",
      python: "4\n-1\n0",
      java: "4\n-1\n0",
      cpp: "4\n-1\n0",
    },
  },

  "gas-station": {
    id: "gas-station",
    title: "Gas Station",
    difficulty: "Medium",
    category: "Array • Greedy",
    description: {
      text: "There are n gas stations along a circular route, where the amount of gas at the ith station is gas[i]. You have a car with an unlimited gas tank and it costs cost[i] of gas to travel from the ith station to its next (i + 1)th station.",
      notes: ["Given two integer arrays gas and cost, return the starting gas station's index if you can travel around the circuit once in the clockwise direction, otherwise return -1."],
    },
    examples: [
      { input: "gas = [1,2,3,4,5], cost = [3,4,5,1,2]", output: "3" },
      { input: "gas = [2,3,4], cost = [3,4,3]", output: "-1" },
    ],
    constraints: ["n == gas.length == cost.length", "1 ≤ n ≤ 10⁵", "0 ≤ gas[i], cost[i] ≤ 10⁴"],
    starterCode: {
      javascript: `function canCompleteCircuit(gas, cost) {
  // Write your solution here
  
}

// Test cases
console.log(canCompleteCircuit([1, 2, 3, 4, 5], [3, 4, 5, 1, 2])); // Expected: 3
console.log(canCompleteCircuit([2, 3, 4], [3, 4, 3])); // Expected: -1`,
      python: `def canCompleteCircuit(gas, cost):
    # Write your solution here
    pass

# Test cases
print(canCompleteCircuit([1, 2, 3, 4, 5], [3, 4, 5, 1, 2]))  # Expected: 3
print(canCompleteCircuit([2, 3, 4], [3, 4, 3]))  # Expected: -1`,
      java: `public class Main {
    public static int canCompleteCircuit(int[] gas, int[] cost) {
        // Write your solution here
        
        return -1;
    }

    public static void main(String[] args) {
        System.out.println(canCompleteCircuit(new int[]{1, 2, 3, 4, 5}, new int[]{3, 4, 5, 1, 2})); // Expected: 3
        System.out.println(canCompleteCircuit(new int[]{2, 3, 4}, new int[]{3, 4, 3})); // Expected: -1
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int canCompleteCircuit(vector<int>& gas, vector<int>& cost) {
    // Write your solution here
    
    return -1;
}

int main() {
    vector<int> g1 = {1, 2, 3, 4, 5}, c1 = {3, 4, 5, 1, 2};
    vector<int> g2 = {2, 3, 4}, c2 = {3, 4, 3};

    cout << canCompleteCircuit(g1, c1) << endl; // Expected: 3
    cout << canCompleteCircuit(g2, c2) << endl; // Expected: -1

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "3\n-1",
      python: "3\n-1",
      java: "3\n-1",
      cpp: "3\n-1",
    },
  },

  "evaluate-reverse-polish-notation": {
    id: "evaluate-reverse-polish-notation",
    title: "Evaluate Reverse Polish Notation",
    difficulty: "Medium",
    category: "Stack • Array",
    description: {
      text: "You are given an array of strings tokens that represents an arithmetic expression in a Reverse Polish Notation.",
      notes: [
        "Evaluate the expression and return an integer that represents the value of the expression.",
        "Division between two integers always truncates toward zero.",
      ],
    },
    examples: [
      { input: 'tokens = ["2","1","+","3","*"]', output: "9" },
      { input: 'tokens = ["4","13","5","/","+"]', output: "6" },
      { input: 'tokens = ["10","6","9","3","+","-11","*","/","*","17","+","5","+"]', output: "22" },
    ],
    constraints: ["1 ≤ tokens.length ≤ 10⁴"],
    starterCode: {
      javascript: `function evalRPN(tokens) {
  // Write your solution here
  
}

// Test cases
console.log(evalRPN(["2", "1", "+", "3", "*"])); // Expected: 9
console.log(evalRPN(["4", "13", "5", "/", "+"])); // Expected: 6
console.log(evalRPN(["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"])); // Expected: 22`,
      python: `def evalRPN(tokens):
    # Write your solution here
    pass

# Test cases
print(evalRPN(["2", "1", "+", "3", "*"]))  # Expected: 9
print(evalRPN(["4", "13", "5", "/", "+"]))  # Expected: 6
print(evalRPN(["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"]))  # Expected: 22`,
      java: `public class Main {
    public static int evalRPN(String[] tokens) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(evalRPN(new String[]{"2", "1", "+", "3", "*"})); // Expected: 9
        System.out.println(evalRPN(new String[]{"4", "13", "5", "/", "+"})); // Expected: 6
        System.out.println(evalRPN(new String[]{"10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"})); // Expected: 22
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int evalRPN(vector<string>& tokens) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<string> t1 = {"2", "1", "+", "3", "*"};
    vector<string> t2 = {"4", "13", "5", "/", "+"};
    vector<string> t3 = {"10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"};

    cout << evalRPN(t1) << endl; // Expected: 9
    cout << evalRPN(t2) << endl; // Expected: 6
    cout << evalRPN(t3) << endl; // Expected: 22

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "9\n6\n22",
      python: "9\n6\n22",
      java: "9\n6\n22",
      cpp: "9\n6\n22",
    },
  },

  "longest-palindromic-substring": {
    id: "longest-palindromic-substring",
    title: "Longest Palindromic Substring",
    difficulty: "Medium",
    category: "String • Dynamic Programming",
    description: {
      text: "Given a string s, return the longest palindromic substring in s.",
      notes: [],
    },
    examples: [
      { input: 's = "cbbd"', output: '"bb"' },
      { input: 's = "racecar"', output: '"racecar"' },
    ],
    constraints: ["1 ≤ s.length ≤ 1000", "s consists of only digits and English letters"],
    starterCode: {
      javascript: `function longestPalindrome(s) {
  // Write your solution here
  
}

// Test cases
console.log(longestPalindrome("cbbd")); // Expected: "bb"
console.log(longestPalindrome("racecar")); // Expected: "racecar"`,
      python: `def longestPalindrome(s):
    # Write your solution here
    pass

# Test cases
print(longestPalindrome("cbbd"))  # Expected: "bb"
print(longestPalindrome("racecar"))  # Expected: "racecar"`,
      java: `public class Main {
    public static String longestPalindrome(String s) {
        // Write your solution here
        
        return "";
    }

    public static void main(String[] args) {
        System.out.println(longestPalindrome("cbbd")); // Expected: bb
        System.out.println(longestPalindrome("racecar")); // Expected: racecar
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

string longestPalindrome(string s) {
    // Write your solution here
    
    return "";
}

int main() {
    cout << longestPalindrome("cbbd") << endl; // Expected: bb
    cout << longestPalindrome("racecar") << endl; // Expected: racecar

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "bb\nracecar",
      python: "bb\nracecar",
      java: "bb\nracecar",
      cpp: "bb\nracecar",
    },
  },

  "distinct-subsequences": {
    id: "distinct-subsequences",
    title: "Distinct Subsequences",
    difficulty: "Hard",
    category: "String • Dynamic Programming",
    description: {
      text: "Given two strings s and t, return the number of distinct subsequences of s which equals t.",
      notes: ["The test cases are generated so that the answer fits on a 32-bit signed integer."],
    },
    examples: [
      { input: 's = "rabbbit", t = "rabbit"', output: "3" },
      { input: 's = "babgbag", t = "bag"', output: "5" },
    ],
    constraints: ["1 ≤ s.length, t.length ≤ 1000"],
    starterCode: {
      javascript: `function numDistinct(s, t) {
  // Write your solution here
  
}

// Test cases
console.log(numDistinct("rabbbit", "rabbit")); // Expected: 3
console.log(numDistinct("babgbag", "bag")); // Expected: 5`,
      python: `def numDistinct(s, t):
    # Write your solution here
    pass

# Test cases
print(numDistinct("rabbbit", "rabbit"))  # Expected: 3
print(numDistinct("babgbag", "bag"))  # Expected: 5`,
      java: `public class Main {
    public static int numDistinct(String s, String t) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(numDistinct("rabbbit", "rabbit")); // Expected: 3
        System.out.println(numDistinct("babgbag", "bag")); // Expected: 5
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int numDistinct(string s, string t) {
    // Write your solution here
    
    return 0;
}

int main() {
    cout << numDistinct("rabbbit", "rabbit") << endl; // Expected: 3
    cout << numDistinct("babgbag", "bag") << endl; // Expected: 5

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

  "regular-expression-matching": {
    id: "regular-expression-matching",
    title: "Regular Expression Matching",
    difficulty: "Hard",
    category: "String • Dynamic Programming",
    description: {
      text: "Given an input string s and a pattern p, implement regular expression matching with support for '.' and '*' where '.' matches any single character and '*' matches zero or more of the preceding element.",
      notes: ["The matching should cover the entire input string (not partial)."],
    },
    examples: [
      { input: 's = "aa", p = "a"', output: "false" },
      { input: 's = "aa", p = "a*"', output: "true" },
      { input: 's = "ab", p = ".*"', output: "true" },
    ],
    constraints: ["1 ≤ s.length ≤ 20", "1 ≤ p.length ≤ 20"],
    starterCode: {
      javascript: `function isMatchRegex(s, p) {
  // Write your solution here
  
}

// Test cases
console.log(isMatchRegex("aa", "a")); // Expected: false
console.log(isMatchRegex("aa", "a*")); // Expected: true
console.log(isMatchRegex("ab", ".*")); // Expected: true`,
      python: `def isMatchRegex(s, p):
    # Write your solution here
    pass

# Test cases
print(isMatchRegex("aa", "a"))  # Expected: False
print(isMatchRegex("aa", "a*"))  # Expected: True
print(isMatchRegex("ab", ".*"))  # Expected: True`,
      java: `public class Main {
    public static boolean isMatchRegex(String s, String p) {
        // Write your solution here
        
        return false;
    }

    public static void main(String[] args) {
        System.out.println(isMatchRegex("aa", "a")); // Expected: false
        System.out.println(isMatchRegex("aa", "a*")); // Expected: true
        System.out.println(isMatchRegex("ab", ".*")); // Expected: true
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

bool isMatchRegex(string s, string p) {
    // Write your solution here
    
    return false;
}

int main() {
    cout << boolalpha;
    cout << isMatchRegex("aa", "a") << endl; // Expected: false
    cout << isMatchRegex("aa", "a*") << endl; // Expected: true
    cout << isMatchRegex("ab", ".*") << endl; // Expected: true

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "false\ntrue\ntrue",
      python: "False\nTrue\nTrue",
      java: "false\ntrue\ntrue",
      cpp: "false\ntrue\ntrue",
    },
  },

  "wildcard-matching": {
    id: "wildcard-matching",
    title: "Wildcard Matching",
    difficulty: "Hard",
    category: "String • Dynamic Programming",
    description: {
      text: "Given an input string s and a pattern p, implement wildcard pattern matching with support for '?' and '*' where '?' matches any single character and '*' matches any sequence of characters (including the empty sequence).",
      notes: ["The matching should cover the entire input string (not partial)."],
    },
    examples: [
      { input: 's = "aa", p = "a"', output: "false" },
      { input: 's = "aa", p = "*"', output: "true" },
      { input: 's = "cb", p = "?a"', output: "false" },
    ],
    constraints: ["0 ≤ s.length, p.length ≤ 2000"],
    starterCode: {
      javascript: `function isMatchWildcard(s, p) {
  // Write your solution here
  
}

// Test cases
console.log(isMatchWildcard("aa", "a")); // Expected: false
console.log(isMatchWildcard("aa", "*")); // Expected: true
console.log(isMatchWildcard("cb", "?a")); // Expected: false`,
      python: `def isMatchWildcard(s, p):
    # Write your solution here
    pass

# Test cases
print(isMatchWildcard("aa", "a"))  # Expected: False
print(isMatchWildcard("aa", "*"))  # Expected: True
print(isMatchWildcard("cb", "?a"))  # Expected: False`,
      java: `public class Main {
    public static boolean isMatchWildcard(String s, String p) {
        // Write your solution here
        
        return false;
    }

    public static void main(String[] args) {
        System.out.println(isMatchWildcard("aa", "a")); // Expected: false
        System.out.println(isMatchWildcard("aa", "*")); // Expected: true
        System.out.println(isMatchWildcard("cb", "?a")); // Expected: false
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

bool isMatchWildcard(string s, string p) {
    // Write your solution here
    
    return false;
}

int main() {
    cout << boolalpha;
    cout << isMatchWildcard("aa", "a") << endl; // Expected: false
    cout << isMatchWildcard("aa", "*") << endl; // Expected: true
    cout << isMatchWildcard("cb", "?a") << endl; // Expected: false

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "false\ntrue\nfalse",
      python: "False\nTrue\nFalse",
      java: "false\ntrue\nfalse",
      cpp: "false\ntrue\nfalse",
    },
  },

  "maximal-rectangle": {
    id: "maximal-rectangle",
    title: "Maximal Rectangle",
    difficulty: "Hard",
    category: "Matrix • Monotonic Stack",
    description: {
      text: "Given a rows x cols binary matrix filled with '0's and '1's, find the largest rectangle containing only '1's and return its area.",
      notes: [],
    },
    examples: [
      {
        input: 'matrix = [["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]',
        output: "6",
      },
      { input: 'matrix = [["0"]]', output: "0" },
      { input: 'matrix = [["1"]]', output: "1" },
    ],
    constraints: ["rows == matrix.length", "cols == matrix[i].length", "1 ≤ rows, cols ≤ 200"],
    starterCode: {
      javascript: `function maximalRectangle(matrix) {
  // Write your solution here
  
}

// Test cases
console.log(maximalRectangle([
  ["1","0","1","0","0"],
  ["1","0","1","1","1"],
  ["1","1","1","1","1"],
  ["1","0","0","1","0"]
])); // Expected: 6
console.log(maximalRectangle([["0"]])); // Expected: 0
console.log(maximalRectangle([["1"]])); // Expected: 1`,
      python: `def maximalRectangle(matrix):
    # Write your solution here
    pass

# Test cases
print(maximalRectangle([
    ["1","0","1","0","0"],
    ["1","0","1","1","1"],
    ["1","1","1","1","1"],
    ["1","0","0","1","0"]
]))  # Expected: 6
print(maximalRectangle([["0"]]))  # Expected: 0
print(maximalRectangle([["1"]]))  # Expected: 1`,
      java: `public class Main {
    public static int maximalRectangle(char[][] matrix) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        char[][] m1 = {
            {'1','0','1','0','0'},
            {'1','0','1','1','1'},
            {'1','1','1','1','1'},
            {'1','0','0','1','0'}
        };
        System.out.println(maximalRectangle(m1)); // Expected: 6
        System.out.println(maximalRectangle(new char[][]{{'0'}})); // Expected: 0
        System.out.println(maximalRectangle(new char[][]{{'1'}})); // Expected: 1
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int maximalRectangle(vector<vector<char>>& matrix) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<vector<char>> m1 = {
        {'1','0','1','0','0'},
        {'1','0','1','1','1'},
        {'1','1','1','1','1'},
        {'1','0','0','1','0'}
    };
    vector<vector<char>> m2 = {{'0'}};
    vector<vector<char>> m3 = {{'1'}};

    cout << maximalRectangle(m1) << endl; // Expected: 6
    cout << maximalRectangle(m2) << endl; // Expected: 0
    cout << maximalRectangle(m3) << endl; // Expected: 1

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "6\n0\n1",
      python: "6\n0\n1",
      java: "6\n0\n1",
      cpp: "6\n0\n1",
    },
  },

  "longest-increasing-path-in-a-matrix": {
    id: "longest-increasing-path-in-a-matrix",
    title: "Longest Increasing Path in a Matrix",
    difficulty: "Hard",
    category: "Matrix • Graph • Dynamic Programming",
    description: {
      text: "Given an m x n integers matrix, return the length of the longest increasing path in matrix.",
      notes: ["From each cell, you can either move in four directions: left, right, up, or down."],
    },
    examples: [
      { input: "matrix = [[9,9,4],[6,6,8],[2,1,1]]", output: "4" },
      { input: "matrix = [[3,4,5],[3,2,6],[2,2,1]]", output: "4" },
      { input: "matrix = [[1]]", output: "1" },
    ],
    constraints: ["m == matrix.length", "n == matrix[i].length", "1 ≤ m, n ≤ 200"],
    starterCode: {
      javascript: `function longestIncreasingPath(matrix) {
  // Write your solution here
  
}

// Test cases
console.log(longestIncreasingPath([[9,9,4],[6,6,8],[2,1,1]])); // Expected: 4
console.log(longestIncreasingPath([[3,4,5],[3,2,6],[2,2,1]])); // Expected: 4
console.log(longestIncreasingPath([[1]])); // Expected: 1`,
      python: `def longestIncreasingPath(matrix):
    # Write your solution here
    pass

# Test cases
print(longestIncreasingPath([[9,9,4],[6,6,8],[2,1,1]]))  # Expected: 4
print(longestIncreasingPath([[3,4,5],[3,2,6],[2,2,1]]))  # Expected: 4
print(longestIncreasingPath([[1]]))  # Expected: 1`,
      java: `public class Main {
    public static int longestIncreasingPath(int[][] matrix) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(longestIncreasingPath(new int[][]{{9,9,4},{6,6,8},{2,1,1}})); // Expected: 4
        System.out.println(longestIncreasingPath(new int[][]{{3,4,5},{3,2,6},{2,2,1}})); // Expected: 4
        System.out.println(longestIncreasingPath(new int[][]{{1}})); // Expected: 1
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int longestIncreasingPath(vector<vector<int>>& matrix) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<vector<int>> m1 = {{9,9,4},{6,6,8},{2,1,1}};
    vector<vector<int>> m2 = {{3,4,5},{3,2,6},{2,2,1}};
    vector<vector<int>> m3 = {{1}};

    cout << longestIncreasingPath(m1) << endl; // Expected: 4
    cout << longestIncreasingPath(m2) << endl; // Expected: 4
    cout << longestIncreasingPath(m3) << endl; // Expected: 1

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

  "best-time-to-buy-and-sell-stock-iii": {
    id: "best-time-to-buy-and-sell-stock-iii",
    title: "Best Time to Buy and Sell Stock III",
    difficulty: "Hard",
    category: "Array • Dynamic Programming",
    description: {
      text: "You are given an array prices where prices[i] is the price of a given stock on the ith day.",
      notes: ["Find the maximum profit you can achieve. You may complete at most two transactions."],
    },
    examples: [
      { input: "prices = [3,3,5,0,0,3,1,4]", output: "6" },
      { input: "prices = [1,2,3,4,5]", output: "4" },
      { input: "prices = [7,6,4,3,1]", output: "0" },
    ],
    constraints: ["1 ≤ prices.length ≤ 10⁵", "0 ≤ prices[i] ≤ 10⁵"],
    starterCode: {
      javascript: `function maxProfitIII(prices) {
  // Write your solution here
  
}

// Test cases
console.log(maxProfitIII([3, 3, 5, 0, 0, 3, 1, 4])); // Expected: 6
console.log(maxProfitIII([1, 2, 3, 4, 5])); // Expected: 4
console.log(maxProfitIII([7, 6, 4, 3, 1])); // Expected: 0`,
      python: `def maxProfitIII(prices):
    # Write your solution here
    pass

# Test cases
print(maxProfitIII([3, 3, 5, 0, 0, 3, 1, 4]))  # Expected: 6
print(maxProfitIII([1, 2, 3, 4, 5]))  # Expected: 4
print(maxProfitIII([7, 6, 4, 3, 1]))  # Expected: 0`,
      java: `public class Main {
    public static int maxProfitIII(int[] prices) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(maxProfitIII(new int[]{3, 3, 5, 0, 0, 3, 1, 4})); // Expected: 6
        System.out.println(maxProfitIII(new int[]{1, 2, 3, 4, 5})); // Expected: 4
        System.out.println(maxProfitIII(new int[]{7, 6, 4, 3, 1})); // Expected: 0
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int maxProfitIII(vector<int>& prices) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> t1 = {3, 3, 5, 0, 0, 3, 1, 4};
    vector<int> t2 = {1, 2, 3, 4, 5};
    vector<int> t3 = {7, 6, 4, 3, 1};

    cout << maxProfitIII(t1) << endl; // Expected: 6
    cout << maxProfitIII(t2) << endl; // Expected: 4
    cout << maxProfitIII(t3) << endl; // Expected: 0

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "6\n4\n0",
      python: "6\n4\n0",
      java: "6\n4\n0",
      cpp: "6\n4\n0",
    },
  },

  "best-time-to-buy-and-sell-stock-iv": {
    id: "best-time-to-buy-and-sell-stock-iv",
    title: "Best Time to Buy and Sell Stock IV",
    difficulty: "Hard",
    category: "Array • Dynamic Programming",
    description: {
      text: "You are given an integer array prices where prices[i] is the price of a given stock on the ith day, and an integer k.",
      notes: ["Find the maximum profit you can achieve. You may complete at most k transactions."],
    },
    examples: [
      { input: "k = 2, prices = [2,4,1]", output: "2" },
      { input: "k = 2, prices = [3,2,6,5,0,3]", output: "7" },
    ],
    constraints: ["1 ≤ k ≤ 100", "1 ≤ prices.length ≤ 1000", "0 ≤ prices[i] ≤ 1000"],
    starterCode: {
      javascript: `function maxProfitIV(k, prices) {
  // Write your solution here
  
}

// Test cases
console.log(maxProfitIV(2, [2, 4, 1])); // Expected: 2
console.log(maxProfitIV(2, [3, 2, 6, 5, 0, 3])); // Expected: 7`,
      python: `def maxProfitIV(k, prices):
    # Write your solution here
    pass

# Test cases
print(maxProfitIV(2, [2, 4, 1]))  # Expected: 2
print(maxProfitIV(2, [3, 2, 6, 5, 0, 3]))  # Expected: 7`,
      java: `public class Main {
    public static int maxProfitIV(int k, int[] prices) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(maxProfitIV(2, new int[]{2, 4, 1})); // Expected: 2
        System.out.println(maxProfitIV(2, new int[]{3, 2, 6, 5, 0, 3})); // Expected: 7
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int maxProfitIV(int k, vector<int>& prices) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> t1 = {2, 4, 1};
    vector<int> t2 = {3, 2, 6, 5, 0, 3};

    cout << maxProfitIV(2, t1) << endl; // Expected: 2
    cout << maxProfitIV(2, t2) << endl; // Expected: 7

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "2\n7",
      python: "2\n7",
      java: "2\n7",
      cpp: "2\n7",
    },
  },

  "first-missing-positive": {
    id: "first-missing-positive",
    title: "First Missing Positive",
    difficulty: "Hard",
    category: "Array • Hash Table",
    description: {
      text: "Given an unsorted integer array nums, return the smallest positive integer that is not present in nums.",
      notes: ["You must implement an algorithm that runs in O(n) time and uses O(1) auxiliary space."],
    },
    examples: [
      { input: "nums = [1,2,0]", output: "3" },
      { input: "nums = [3,4,-1,1]", output: "2" },
      { input: "nums = [7,8,9,11,12]", output: "1" },
    ],
    constraints: ["1 ≤ nums.length ≤ 10⁵", "-2³¹ ≤ nums[i] ≤ 2³¹ - 1"],
    starterCode: {
      javascript: `function firstMissingPositive(nums) {
  // Write your solution here
  
}

// Test cases
console.log(firstMissingPositive([1, 2, 0])); // Expected: 3
console.log(firstMissingPositive([3, 4, -1, 1])); // Expected: 2
console.log(firstMissingPositive([7, 8, 9, 11, 12])); // Expected: 1`,
      python: `def firstMissingPositive(nums):
    # Write your solution here
    pass

# Test cases
print(firstMissingPositive([1, 2, 0]))  # Expected: 3
print(firstMissingPositive([3, 4, -1, 1]))  # Expected: 2
print(firstMissingPositive([7, 8, 9, 11, 12]))  # Expected: 1`,
      java: `public class Main {
    public static int firstMissingPositive(int[] nums) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(firstMissingPositive(new int[]{1, 2, 0})); // Expected: 3
        System.out.println(firstMissingPositive(new int[]{3, 4, -1, 1})); // Expected: 2
        System.out.println(firstMissingPositive(new int[]{7, 8, 9, 11, 12})); // Expected: 1
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int firstMissingPositive(vector<int>& nums) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> t1 = {1, 2, 0};
    vector<int> t2 = {3, 4, -1, 1};
    vector<int> t3 = {7, 8, 9, 11, 12};

    cout << firstMissingPositive(t1) << endl; // Expected: 3
    cout << firstMissingPositive(t2) << endl; // Expected: 2
    cout << firstMissingPositive(t3) << endl; // Expected: 1

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "3\n2\n1",
      python: "3\n2\n1",
      java: "3\n2\n1",
      cpp: "3\n2\n1",
    },
  },

  "frog-jump": {
    id: "frog-jump",
    title: "Frog Jump",
    difficulty: "Hard",
    category: "Array • Dynamic Programming",
    description: {
      text: "A frog is crossing a river divided into units where stones exist at positions in sorted array stones. The frog starts on stone 0 with a first jump of 1 unit.",
      notes: [
        "If the frog's last jump was k units, its next jump must be either k - 1, k, or k + 1 units.",
        "Return true if the frog can cross the river by landing on the last stone, or false otherwise.",
      ],
    },
    examples: [
      { input: "stones = [0,1,3,5,6,8,12,17]", output: "true" },
      { input: "stones = [0,1,2,3,4,8,9,11]", output: "false" },
    ],
    constraints: ["2 ≤ stones.length ≤ 2000", "0 ≤ stones[i] ≤ 2³¹ - 1"],
    starterCode: {
      javascript: `function canCross(stones) {
  // Write your solution here
  
}

// Test cases
console.log(canCross([0, 1, 3, 5, 6, 8, 12, 17])); // Expected: true
console.log(canCross([0, 1, 2, 3, 4, 8, 9, 11])); // Expected: false`,
      python: `def canCross(stones):
    # Write your solution here
    pass

# Test cases
print(canCross([0, 1, 3, 5, 6, 8, 12, 17]))  # Expected: True
print(canCross([0, 1, 2, 3, 4, 8, 9, 11]))  # Expected: False`,
      java: `public class Main {
    public static boolean canCross(int[] stones) {
        // Write your solution here
        
        return false;
    }

    public static void main(String[] args) {
        System.out.println(canCross(new int[]{0, 1, 3, 5, 6, 8, 12, 17})); // Expected: true
        System.out.println(canCross(new int[]{0, 1, 2, 3, 4, 8, 9, 11})); // Expected: false
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

bool canCross(vector<int>& stones) {
    // Write your solution here
    
    return false;
}

int main() {
    vector<int> t1 = {0, 1, 3, 5, 6, 8, 12, 17};
    vector<int> t2 = {0, 1, 2, 3, 4, 8, 9, 11};

    cout << boolalpha;
    cout << canCross(t1) << endl; // Expected: true
    cout << canCross(t2) << endl; // Expected: false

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

  "palindrome-partitioning-ii": {
    id: "palindrome-partitioning-ii",
    title: "Palindrome Partitioning II",
    difficulty: "Hard",
    category: "String • Dynamic Programming",
    description: {
      text: "Given a string s, partition s such that every substring of the partition is a palindrome.",
      notes: ["Return the minimum cuts needed for a palindrome partitioning of s."],
    },
    examples: [
      { input: 's = "aab"', output: "1" },
      { input: 's = "a"', output: "0" },
      { input: 's = "ab"', output: "1" },
    ],
    constraints: ["1 ≤ s.length ≤ 2000", "s consists of lowercase English letters only"],
    starterCode: {
      javascript: `function minCut(s) {
  // Write your solution here
  
}

// Test cases
console.log(minCut("aab")); // Expected: 1
console.log(minCut("a")); // Expected: 0
console.log(minCut("ab")); // Expected: 1`,
      python: `def minCut(s):
    # Write your solution here
    pass

# Test cases
print(minCut("aab"))  # Expected: 1
print(minCut("a"))  # Expected: 0
print(minCut("ab"))  # Expected: 1`,
      java: `public class Main {
    public static int minCut(String s) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(minCut("aab")); // Expected: 1
        System.out.println(minCut("a")); // Expected: 0
        System.out.println(minCut("ab")); // Expected: 1
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int minCut(string s) {
    // Write your solution here
    
    return 0;
}

int main() {
    cout << minCut("aab") << endl; // Expected: 1
    cout << minCut("a") << endl; // Expected: 0
    cout << minCut("ab") << endl; // Expected: 1

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "1\n0\n1",
      python: "1\n0\n1",
      java: "1\n0\n1",
      cpp: "1\n0\n1",
    },
  },

  "dungeon-game": {
    id: "dungeon-game",
    title: "Dungeon Game",
    difficulty: "Hard",
    category: "Matrix • Dynamic Programming",
    description: {
      text: "The demons had captured the princess and imprisoned her in the bottom-right corner of a dungeon consisting of m x n rooms. The knight starts at the top-left room and must fight his way through to rescue the princess.",
      notes: [
        "The knight has an initial health point represented by a positive integer. If at any point his health point drops to 0 or below, he dies immediately.",
        "Return the knight's minimum initial health so that he can rescue the princess.",
      ],
    },
    examples: [
      { input: "dungeon = [[-2,-3,3],[-5,-10,1],[10,30,-5]]", output: "7" },
      { input: "dungeon = [[0]]", output: "1" },
    ],
    constraints: ["m == dungeon.length", "n == dungeon[i].length", "1 ≤ m, n ≤ 200"],
    starterCode: {
      javascript: `function calculateMinimumHP(dungeon) {
  // Write your solution here
  
}

// Test cases
console.log(calculateMinimumHP([[-2,-3,3],[-5,-10,1],[10,30,-5]])); // Expected: 7
console.log(calculateMinimumHP([[0]])); // Expected: 1`,
      python: `def calculateMinimumHP(dungeon):
    # Write your solution here
    pass

# Test cases
print(calculateMinimumHP([[-2,-3,3],[-5,-10,1],[10,30,-5]]))  # Expected: 7
print(calculateMinimumHP([[0]]))  # Expected: 1`,
      java: `public class Main {
    public static int calculateMinimumHP(int[][] dungeon) {
        // Write your solution here
        
        return 1;
    }

    public static void main(String[] args) {
        System.out.println(calculateMinimumHP(new int[][]{{-2,-3,3},{-5,-10,1},{10,30,-5}})); // Expected: 7
        System.out.println(calculateMinimumHP(new int[][]{{0}})); // Expected: 1
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int calculateMinimumHP(vector<vector<int>>& dungeon) {
    // Write your solution here
    
    return 1;
}

int main() {
    vector<vector<int>> d1 = {{-2,-3,3},{-5,-10,1},{10,30,-5}};
    vector<vector<int>> d2 = {{0}};

    cout << calculateMinimumHP(d1) << endl; // Expected: 7
    cout << calculateMinimumHP(d2) << endl; // Expected: 1

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "7\n1",
      python: "7\n1",
      java: "7\n1",
      cpp: "7\n1",
    },
  },

  "russian-doll-envelopes": {
    id: "russian-doll-envelopes",
    title: "Russian Doll Envelopes",
    difficulty: "Hard",
    category: "Array • Binary Search • Dynamic Programming",
    description: {
      text: "You are given a 2D array of integers envelopes where envelopes[i] = [wi, hi] represents the width and the height of an envelope.",
      notes: [
        "One envelope can fit into another if and only if both the width and height of one envelope are greater than the other envelope's width and height.",
        "Return the maximum number of envelopes you can Russian doll (i.e., put one inside the other).",
      ],
    },
    examples: [
      { input: "envelopes = [[5,4],[6,4],[6,7],[2,3]]", output: "3" },
      { input: "envelopes = [[1,1],[1,1],[1,1]]", output: "1" },
    ],
    constraints: ["1 ≤ envelopes.length ≤ 10⁵", "envelopes[i].length == 2"],
    starterCode: {
      javascript: `function maxEnvelopes(envelopes) {
  // Write your solution here
  
}

// Test cases
console.log(maxEnvelopes([[5,4],[6,4],[6,7],[2,3]])); // Expected: 3
console.log(maxEnvelopes([[1,1],[1,1],[1,1]])); // Expected: 1`,
      python: `def maxEnvelopes(envelopes):
    # Write your solution here
    pass

# Test cases
print(maxEnvelopes([[5,4],[6,4],[6,7],[2,3]]))  # Expected: 3
print(maxEnvelopes([[1,1],[1,1],[1,1]]))  # Expected: 1`,
      java: `public class Main {
    public static int maxEnvelopes(int[][] envelopes) {
        // Write your solution here
        
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(maxEnvelopes(new int[][]{{5,4},{6,4},{6,7},{2,3}})); // Expected: 3
        System.out.println(maxEnvelopes(new int[][]{{1,1},{1,1},{1,1}})); // Expected: 1
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int maxEnvelopes(vector<vector<int>>& envelopes) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<vector<int>> e1 = {{5,4},{6,4},{6,7},{2,3}};
    vector<vector<int>> e2 = {{1,1},{1,1},{1,1}};

    cout << maxEnvelopes(e1) << endl; // Expected: 3
    cout << maxEnvelopes(e2) << endl; // Expected: 1

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "3\n1",
      python: "3\n1",
      java: "3\n1",
      cpp: "3\n1",
    },
  },

  "shortest-path-in-a-grid-with-obstacles-elimination": {
    id: "shortest-path-in-a-grid-with-obstacles-elimination",
    title: "Shortest Path in a Grid with Obstacles Elimination",
    difficulty: "Hard",
    category: "Graph • Breadth-First Search",
    description: {
      text: "You are given an m x n integer matrix grid where each cell is either 0 (empty) or 1 (obstacle). You can move up, down, left, or right from and to an empty cell in one step.",
      notes: ["Return the minimum number of steps to walk from the upper left corner (0, 0) to the lower right corner (m - 1, n - 1) given that you can eliminate at most k obstacles. If it is not possible, return -1."],
    },
    examples: [
      { input: "grid = [[0,0,0],[1,1,0],[0,0,0],[0,1,1],[0,0,0]], k = 1", output: "6" },
      { input: "grid = [[0,1,1],[1,1,1],[1,0,0]], k = 1", output: "-1" },
    ],
    constraints: ["m == grid.length", "n == grid[i].length", "1 ≤ m, n ≤ 40", "1 ≤ k ≤ m * n"],
    starterCode: {
      javascript: `function shortestPath(grid, k) {
  // Write your solution here
  
}

// Test cases
console.log(shortestPath([[0,0,0],[1,1,0],[0,0,0],[0,1,1],[0,0,0]], 1)); // Expected: 6
console.log(shortestPath([[0,1,1],[1,1,1],[1,0,0]], 1)); // Expected: -1`,
      python: `def shortestPath(grid, k):
    # Write your solution here
    pass

# Test cases
print(shortestPath([[0,0,0],[1,1,0],[0,0,0],[0,1,1],[0,0,0]], 1))  # Expected: 6
print(shortestPath([[0,1,1],[1,1,1],[1,0,0]], 1))  # Expected: -1`,
      java: `public class Main {
    public static int shortestPath(int[][] grid, int k) {
        // Write your solution here
        
        return -1;
    }

    public static void main(String[] args) {
        System.out.println(shortestPath(new int[][]{{0,0,0},{1,1,0},{0,0,0},{0,1,1},{0,0,0}}, 1)); // Expected: 6
        System.out.println(shortestPath(new int[][]{{0,1,1},{1,1,1},{1,0,0}}, 1)); // Expected: -1
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int shortestPath(vector<vector<int>>& grid, int k) {
    // Write your solution here
    
    return -1;
}

int main() {
    vector<vector<int>> g1 = {{0,0,0},{1,1,0},{0,0,0},{0,1,1},{0,0,0}};
    vector<vector<int>> g2 = {{0,1,1},{1,1,1},{1,0,0}};

    cout << shortestPath(g1, 1) << endl; // Expected: 6
    cout << shortestPath(g2, 1) << endl; // Expected: -1

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "6\n-1",
      python: "6\n-1",
      java: "6\n-1",
      cpp: "6\n-1",
    },
  },
};
