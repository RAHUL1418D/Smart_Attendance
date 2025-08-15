using System;
using System.Windows;
using Microsoft.Win32.TaskScheduler;

namespace Smart_Attendance
{
    public partial class AdminDashboard : Window
    {
        public AdminDashboard()
        {
            InitializeComponent();
            PopulatePopupTimeComboBoxes();
        }

        private void PopulatePopupTimeComboBoxes()
        {
            for (int h = 0; h < 24; h++)
                PopupHourComboBox.Items.Add(h.ToString("D2"));  // 00, 01, ..., 23

            for (int m = 0; m < 60; m += 1)
                PopupMinuteComboBox.Items.Add(m.ToString("D2"));  // 00, 05, 10, ..., 55

            PopupHourComboBox.SelectedIndex = 9;  // default 09:00
            PopupMinuteComboBox.SelectedIndex = 0;
        }

        // Create Folder button handler
        private void CreateFolderButton_Click(object sender, RoutedEventArgs e)
        {
            string folderName = "SmartAttendanceFolder";
            CreateTaskSchedulerFolder(folderName);
        }

        private void CreateTaskSchedulerFolder(string folderName)
        {
            try
            {
                using (TaskService ts = new TaskService())
                {
                    if (ts.RootFolder.SubFolders.Exists(folderName))
                    {
                        MessageBox.Show($"Folder '{folderName}' already exists.");
                    }
                    else
                    {
                        ts.RootFolder.CreateFolder(folderName);
                        MessageBox.Show($"Folder '{folderName}' created successfully.");
                    }
                }
            }
            catch (Exception ex)
            {
                MessageBox.Show($"Error: {ex.Message}");
            }
        }

        // Info buttons handlers
        private void CreateFolderInfo_Click(object sender, RoutedEventArgs e)
        {
            MessageBox.Show("Creates a folder in Windows Task Scheduler to manage scheduled tasks related to Smart Attendance.");
        }

        private void SetTimeInfo_Click(object sender, RoutedEventArgs e)
        {
            MessageBox.Show("Sets a specific time to send emails to students who are marked absent.");
        }

        private void ChangeTimeInfo_Click(object sender, RoutedEventArgs e)
        {
            MessageBox.Show("Modifies the scheduled time for sending absence notification emails.");
        }

        // Set Time button opens popup
        private void SetTimeButton_Click(object sender, RoutedEventArgs e)
        {
            TimePickerPopup.IsOpen = true;
        }

        // Popup OK button clicked
        private void PopupOkButton_Click(object sender, RoutedEventArgs e)
        {
            if (PopupHourComboBox.SelectedItem == null || PopupMinuteComboBox.SelectedItem == null)
            {
                MessageBox.Show("Please select both hour and minute.");
                return;
            }

            int hour = int.Parse(PopupHourComboBox.SelectedItem.ToString());
            int minute = int.Parse(PopupMinuteComboBox.SelectedItem.ToString());

            TimePickerPopup.IsOpen = false;

            try
            {
                using (TaskService ts = new TaskService())
                {
                    string folderName = "SmartAttendanceFolder";
                    TaskFolder folder;

                    // Check if folder exists, else create it
                    if (ts.RootFolder.SubFolders.Exists(folderName))
                        folder = ts.GetFolder(folderName);
                    else
                        folder = ts.RootFolder.CreateFolder(folderName);

                    string taskName = "DailyMailerTask";

                    // Delete existing task with same name, if any
                    if (folder.Tasks.Exists(taskName))
                        folder.DeleteTask(taskName);

                    // Path to the directory where your script lives
                    string workingDirectory = @"C:\Users\anant\Desktop\daily-attendance-mailer";

                    // Build the CMD command that changes to the directory and runs the script
                    string cmdArguments = $"/c \"cd /d {workingDirectory} && node src/index.js\"";

                    // Create a new task definition
                    TaskDefinition td = ts.NewTask();
                    td.RegistrationInfo.Description = "Send daily absence emails to students using Node.js script";

                    // Run with highest privileges
                    td.Principal.RunLevel = TaskRunLevel.Highest;

                    // Create daily trigger starting from today at selected time
                    DateTime startTime = DateTime.Today.AddHours(hour).AddMinutes(minute);
                    if (startTime < DateTime.Now)
                    {
                        startTime = startTime.AddDays(1);
                    }
                    td.Triggers.Add(new DailyTrigger { StartBoundary = startTime, DaysInterval = 1 });

                    // Run the task using CMD to ensure the correct working directory
                    td.Actions.Add(new ExecAction("cmd.exe", cmdArguments, null));

                    // Register the task
                    folder.RegisterTaskDefinition(taskName, td);

                    MessageBox.Show($"Task scheduled successfully at {hour:D2}:{minute:D2} daily.");
                }
            }
            catch (Exception ex)
            {
                MessageBox.Show($"Error scheduling task: {ex.Message}");
            }
        }
    }
}
