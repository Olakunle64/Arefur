# file name is "Overall horses for metabolomics Jan 2026-updated (2) (1).xlsx"

# focus on the first sheet
# sort data by Lab ID
# save the data to a new file

import pandas as pd

# read the excel file
df = pd.read_excel("Metabolomics project-horse info-IS 061626.xlsx", sheet_name="Total Counts")

# print(df.columns)
# print(df.head())
# sort data by Lab ID
df = df.sort_values(by="Lab ID")
# print(df.head())

# count how many rows have "Unaffected", "CVCM", "eNAD" in Phenotype? COLUMN
print(f"Number of rows with 'Unaffected': {df[df["Phenotype?"] == "Unaffected"].shape[0]}")
print(f"Number of rows with 'CVCM': {df[df["Phenotype?"] == "CVCM"].shape[0]}")
print(f"Number of rows with 'eNAD/EDM': {df[df["Phenotype?"] == "eNAD/EDM"].shape[0]}")

# TOTAL NUMBER OF ROWS
print(f"Total number of rows: {df.shape[0]}")

# I want you to work on EDTA-P and HEP-P columns.
# I want you to create a new column and if the the value of HEP-P is "Yes", then the value of the new column should be "HEP", otherwise it should be "EDTA".
df["Plasma Type"] = df["HEP -P"].apply(lambda x: "HEP" if x == "Yes" else "EDTA")

# save the data to a new file      
df.to_excel("Metabolomics project-horse info-IS-sorted-062226.xlsx", index=False)

