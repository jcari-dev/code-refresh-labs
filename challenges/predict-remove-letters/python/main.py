import re

text = "x7Y8z9"
text = re.sub(r"[a-zA-Z]", "", text)
print(text)
