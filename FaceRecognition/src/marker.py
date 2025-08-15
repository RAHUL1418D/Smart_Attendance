import pandas as pd
from datetime import datetime

# Function to search and update the cell
def update_student_attendance(filename, student_names):
    # Load the existing Excel file
    df = pd.read_excel(filename)

    # Get today's date (column name)
    today_date = datetime.today().strftime('%H-%M-%S')

    # Check if today's date column exists, if not, add it just before 'Total'
    if today_date not in df.columns:
        # Insert the new column before the 'Total' column
        total_column_index = df.columns.get_loc('Total')  # Find the index of 'Total'
        df.insert(total_column_index, today_date, None)  # Insert today's date column before 'Total'
        # print(f"Column for today's date '{today_date}' added successfully.")
    
    # Iterate through the list of student names and mark attendance
    for student_name in student_names:
        # Find the student name in the 'Name' column
        student_row = df[df['Name'] == student_name]

        # If student name is found, insert "1" in the cell corresponding to today's date
        if not student_row.empty:
            # Get the index of the row where the student is found
            student_index = student_row.index[0]
            
            # Mark attendance for today (set "1" in the respective cell)
            df.at[student_index, today_date] = 1

            # Now, count all '1' values from column 3 (today's date column) to the column just before "Total"
            total_column = 'Total'
            total_columns = df.columns[2:df.columns.get_loc(total_column)]  # Columns from the 3rd to before "Total"

            # Count the '1' values in the relevant columns for the student
            total_count = df.loc[student_index, total_columns].sum()

            # Update the "Total" column with the count
            df.at[student_index, total_column] = total_count

            # print(f"Attendance for {student_name} updated successfully. Total attendance: {total_count}")
        else:
            print(f"Student '{student_name}' not found.")

    # Save the updated DataFrame back to the Excel file
    df.to_excel(filename, index=False)
    # print("All attendance updates completed.")

# Example usage
# student_names = ['Jeevith', 'John', 'Alice']  # List of student names
# update_student_attendance('output.xlsx', student_names)
