class Solution:
    def wordPattern(self, pattern: str, s: str) -> bool:

        char_to_word = {}
        word_to_char = {}

        words = s.split()

        if len(words) != len(pattern):
            return False

        for i in range(len(pattern)):

            if pattern[i] in char_to_word and char_to_word[pattern[i]] != words[i]:
                return False

            if words[i] in word_to_char and word_to_char[words[i]] != pattern[i]:
                return False

            char_to_word[pattern[i]] = words[i]
            word_to_char[words[i]] = pattern[i]

        return True


solution = Solution()

print(solution.wordPattern("abba", "dog cat cat dog"))
