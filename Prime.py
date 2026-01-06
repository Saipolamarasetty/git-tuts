import math

def is_prime(number):
    """
    Checks if a given number is a prime number.

    Args:
        number (int): The integer to be checked.

    Returns:
        bool: True if the number is prime, False otherwise.
    """
    if number <= 1:
        return False  # Numbers less than or equal to 1 are not prime
    
    # Check for divisibility from 2 up to the square root of the number
    # We only need to check up to the square root because if a number 'n' has a factor 'f' greater than sqrt(n),
    # then it must also have a factor 'n/f' which is less than sqrt(n).
    for i in range(2, int(math.sqrt(number)) + 1):
        if number % i == 0:
            return False  # Found a divisor, so it's not prime
    return True  # No divisors found, so it's prime

# Example usage
num_to_check = int(input("Enter an integer to check for primality: "))

if is_prime(num_to_check):
    print(f"{num_to_check} is a prime number.")
else:
    print(f"{num_to_check} is not a prime number.")