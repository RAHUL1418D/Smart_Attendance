//using System;
//using System.Collections.Generic;
//using System.Linq;
//using System.Text;
//using System.Threading.Tasks;
//using System.Windows;
//using System.Windows.Controls;
//using System.Windows.Data;
//using System.Windows.Documents;
//using System.Windows.Input;
//using System.Windows.Media;
//using System.Windows.Media.Imaging;
//using System.Windows.Shapes;

//namespace Smart_Attendance
//{
//    /// <summary>
//    /// Interaction logic for ViewSchedulesWindow.xaml
//    /// </summary>
//    public partial class ViewSchedulesWindow : Window
//    {
//        public ViewSchedulesWindow()
//        {
//            InitializeComponent();

//            // Sample data - replace this with actual data from your MongoDB database
//            var schedules = new List<Schedule>
//            {
//                new Schedule { ScheduledTime = DateTime.Now.AddHours(1), Recurrence = "Daily", Status = "Pending", NextExecution = DateTime.Now.AddDays(1) },
//                new Schedule { ScheduledTime = DateTime.Now.AddHours(2), Recurrence = "Weekly", Status = "Pending", NextExecution = DateTime.Now.AddDays(7) }
//            };

//            // Binding the sample data to the DataGrid
//            SchedulesDataGrid.ItemsSource = schedules;
//        }

//        // Event handler for the Change button click
//        private void ChangeButton_Click(object sender, RoutedEventArgs e)
//        {
//            // Get the selected schedule (from the button's Tag)
//            var schedule = (Schedule)((Button)sender).Tag;

//            // Open the ChangeSchedule window with the selected schedule
//            //ChangeSchedulesWindow changeWindow = new ChangeSchedulesWindow(schedule);
//            //changeWindow.Show();
//        }
//    }

//    // Sample Schedule class for binding (you can replace it with your actual data model)
//    public class Schedule
//    {
//        public DateTime ScheduledTime { get; set; }
//        public string Recurrence { get; set; }
//        public string Status { get; set; }
//        public DateTime NextExecution { get; set; }
//    }
//}
