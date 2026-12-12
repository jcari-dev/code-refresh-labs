import re

text = "ab12cd34"
text = re.sub(r"\d", "", text)
print(text)
