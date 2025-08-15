using MongoDB.Driver;
using MongoDB.Bson;
using System;
using System.Windows;
using System.Windows.Controls;
using System.Collections.Generic;

namespace Smart_Attendance
{
    public partial class Attendance : Window
    {
        private IMongoCollection<BsonDocument> studentCollection;

        public Attendance()
        {
            InitializeComponent();

            try
            {
                // MongoDB connection
                var client = new MongoClient("mongodb://localhost:27017"); // Adjust if necessary
                var database = client.GetDatabase("college"); // Database name
                studentCollection = database.GetCollection<BsonDocument>("students"); // Students collection

                // Check the connection
                var ping = database.RunCommandAsync((Command<BsonDocument>)"{ping:1}").Result;

                // Display a success message
                StatusTextBlock.Text = "Successfully connected to the database!";

                // Fetch and display all data from the 'students' collection
                DisplayStudentData();
            }
            catch (Exception ex)
            {
                // Display an error message if connection fails
                StatusTextBlock.Text = $"Connection failed: {ex.Message}";
            }
        }

        private void DisplayStudentData()
        {
            // Fetch all students data from the database
            var students = studentCollection.Find(new BsonDocument()).ToList();

            // Iterate through students and display them
            foreach (var student in students)
            {
                // Create a string representation of the student
                string studentInfo = $"Student ID: {student["studentId"]}, Name: {student["name"]}, Age: {student["dob"]}";

                // Add the student info to the TextBlock (or use a ListBox for better presentation)
                StatusTextBlock.Text += "\n" + studentInfo;  // Append each student's info
            }
        }
    }
}
