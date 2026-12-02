## ClickAttend - College attendance management system
```
Purpose: It's just build to take my collage attendance system from maual work of:
1. Carry attendance sheet with us daily
2. Calculating attendance percentage of students
3. Sending reports to students
4. Maintaining attendance sheets records
5. Submitting those attendance sheets to management
and to make it more easy in daily bussy schedule of collage lectures,
I dicided to build this application so teachers would focus better on student performance.

Time and efforts it save: 
1. efforts - you will never go to carry paper sheet with you, you always have it in your mobile
   time - it takes 20% lesstime to make clicks than to mark with pen on paper
```

To start application: 


Data to test the application -

```
1 .>

USE clickattend_db; INSERT INTO `user` (`email`, `password`, `role`) VALUES ('student1@clickattend.com', '$2b$12$27e5xeOzNDQ1.7Cm9w5ccuUxHTu8PV1j7/q/XOfvhL55ja/Po35hS', 'STUDENT'), ('student2@clickattend.com', '$2b$12$27e5xeOzNDQ1.7Cm9w5ccuUxHTu8PV1j7/q/XOfvhL55ja/Po35hS', 'STUDENT'), ('student3@clickattend.com', '$2b$12$27e5xeOzNDQ1.7Cm9w5ccuUxHTu8PV1j7/q/XOfvhL55ja/Po35hS', 'STUDENT'), ('student4@clickattend.com', '$2b$12$27e5xeOzNDQ1.7Cm9w5ccuUxHTu8PV1j7/q/XOfvhL55ja/Po35hS', 'STUDENT'), ('student5@clickattend.com', '$2b$12$27e5xeOzNDQ1.7Cm9w5ccuUxHTu8PV1j7/q/XOfvhL55ja/Po35hS', 'STUDENT'), ('student6@clickattend.com', '$2b$12$27e5xeOzNDQ1.7Cm9w5ccuUxHTu8PV1j7/q/XOfvhL55ja/Po35hS', 'STUDENT'), ('student7@clickattend.com', '$2b$12$27e5xeOzNDQ1.7Cm9w5ccuUxHTu8PV1j7/q/XOfvhL55ja/Po35hS', 'STUDENT'), ('student8@clickattend.com', '$2b$12$27e5xeOzNDQ1.7Cm9w5ccuUxHTu8PV1j7/q/XOfvhL55ja/Po35hS', 'STUDENT'), ('student9@clickattend.com', '$2b$12$27e5xeOzNDQ1.7Cm9w5ccuUxHTu8PV1j7/q/XOfvhL55ja/Po35hS', 'STUDENT'), ('student10@clickattend.com', '$2b$12$27e5xeOzNDQ1.7Cm9w5ccuUxHTu8PV1j7/q/XOfvhL55ja/Po35hS', 'STUDENT'), ('student11@clickattend.com', '$2b$12$27e5xeOzNDQ1.7Cm9w5ccuUxHTu8PV1j7/q/XOfvhL55ja/Po35hS', 'STUDENT'), ('student12@clickattend.com', '$2b$12$27e5xeOzNDQ1.7Cm9w5ccuUxHTu8PV1j7/q/XOfvhL55ja/Po35hS', 'STUDENT'), ('student13@clickattend.com', '$2b$12$27e5xeOzNDQ1.7Cm9w5ccuUxHTu8PV1j7/q/XOfvhL55ja/Po35hS', 'STUDENT'), ('student14@clickattend.com', '$2b$12$27e5xeOzNDQ1.7Cm9w5ccuUxHTu8PV1j7/q/XOfvhL55ja/Po35hS', 'STUDENT'), ('student15@clickattend.com', '$2b$12$27e5xeOzNDQ1.7Cm9w5ccuUxHTu8PV1j7/q/XOfvhL55ja/Po35hS', 'STUDENT'), ('student16@clickattend.com', '$2b$12$27e5xeOzNDQ1.7Cm9w5ccuUxHTu8PV1j7/q/XOfvhL55ja/Po35hS', 'STUDENT'), ('student17@clickattend.com', '$2b$12$27e5xeOzNDQ1.7Cm9w5ccuUxHTu8PV1j7/q/XOfvhL55ja/Po35hS', 'STUDENT'), ('student18@clickattend.com', '$2b$12$27e5xeOzNDQ1.7Cm9w5ccuUxHTu8PV1j7/q/XOfvhL55ja/Po35hS', 'STUDENT'), ('student19@clickattend.com', '$2b$12$27e5xeOzNDQ1.7Cm9w5ccuUxHTu8PV1j7/q/XOfvhL55ja/Po35hS', 'STUDENT'), ('student20@clickattend.com', '$2b$12$27e5xeOzNDQ1.7Cm9w5ccuUxHTu8PV1j7/q/XOfvhL55ja/Po35hS', 'STUDENT');


2.>
INSERT INTO `user` (`email`, `password`, `role`) VALUES ('teacher1@clickattend.com', '$2b$12$27e5xe0zNDQ1.7Cm9w5ccuUxHTu8PV1j7/q/X0FvhL55ja/Po35hS', 'TEACHER'), ('teacher2@clickattend.com', '$2b$12$27e5xe0zNDQ1.7Cm9w5ccuUxHTu8PV1j7/q/X0FvhL55ja/Po35hS', 'TEACHER'), ('teacher3@clickattend.com', '$2b$12$27e5xe0zNDQ1.7Cm9w5ccuUxHTu8PV1j7/q/X0FvhL55ja/Po35hS', 'TEACHER'), ('teacher4@clickattend.com', '$2b$12$27e5xe0zNDQ1.7Cm9w5ccuUxHTu8PV1j7/q/X0FvhL55ja/Po35hS', 'TEACHER');


3.>

INSERT INTO `user` (`email`, `password`, `role`)
VALUES (
  'management1@clickattend.com',
  '$2b$12$27e5xe0zNDQl.7Cm9w5ccuUxHTu8PV1j7/q/X0FvhL55ja/Po35hS',
  'MANAGEMENT'
);

4.>

INSERT INTO `department` (`name`) VALUES ('Computer Engineering'), ('Electronics and Telecommunication');


5.>
INSERT INTO `student` (`name`, `roll_no`, `department_id`, `user_id`)
VALUES
 
  ('Aarav Sharma', 1, (SELECT `id` FROM `department` WHERE `name` = 'Computer Engineering'), (SELECT `id` FROM `user` WHERE `email` = 'student1@clickattend.com')),
  ('Ananya Verma', 2, (SELECT `id` FROM `department` WHERE `name` = 'Computer Engineering'), (SELECT `id` FROM `user` WHERE `email` = 'student2@clickattend.com')),
  ('Rohan Patel', 3, (SELECT `id` FROM `department` WHERE `name` = 'Computer Engineering'), (SELECT `id` FROM `user` WHERE `email` = 'student3@clickattend.com')),
  ('Priya Nair', 4, (SELECT `id` FROM `department` WHERE `name` = 'Computer Engineering'), (SELECT `id` FROM `user` WHERE `email` = 'student4@clickattend.com')),
  ('Vikram Singh', 5, (SELECT `id` FROM `department` WHERE `name` = 'Computer Engineering'), (SELECT `id` FROM `user` WHERE `email` = 'student5@clickattend.com')),
  ('Neha Gupta', 6, (SELECT `id` FROM `department` WHERE `name` = 'Computer Engineering'), (SELECT `id` FROM `user` WHERE `email` = 'student6@clickattend.com')),
  ('Aditya Iyer', 7, (SELECT `id` FROM `department` WHERE `name` = 'Computer Engineering'), (SELECT `id` FROM `user` WHERE `email` = 'student7@clickattend.com')),
  ('Pooja Joshi', 8, (SELECT `id` FROM `department` WHERE `name` = 'Computer Engineering'), (SELECT `id` FROM `user` WHERE `email` = 'student8@clickattend.com')),
  ('Siddharth Kulkarni', 9, (SELECT `id` FROM `department` WHERE `name` = 'Computer Engineering'), (SELECT `id` FROM `user` WHERE `email` = 'student9@clickattend.com')),
  ('Kavya Reddy', 10, (SELECT `id` FROM `department` WHERE `name` = 'Computer Engineering'), (SELECT `id` FROM `user` WHERE `email` = 'student10@clickattend.com')),

 
  ('Arjun Mehta', 11, (SELECT `id` FROM `department` WHERE `name` = 'Electronics and Telecommunication'), (SELECT `id` FROM `user` WHERE `email` = 'student11@clickattend.com')),
  ('Sneha Deshmukh', 12, (SELECT `id` FROM `department` WHERE `name` = 'Electronics and Telecommunication'), (SELECT `id` FROM `user` WHERE `email` = 'student12@clickattend.com')),
  ('Karan Malhotra', 13, (SELECT `id` FROM `department` WHERE `name` = 'Electronics and Telecommunication'), (SELECT `id` FROM `user` WHERE `email` = 'student13@clickattend.com')),
  ('Divya Chatterjee', 14, (SELECT `id` FROM `department` WHERE `name` = 'Electronics and Telecommunication'), (SELECT `id` FROM `user` WHERE `email` = 'student14@clickattend.com')),
  ('Rahul Tiwari', 15, (SELECT `id` FROM `department` WHERE `name` = 'Electronics and Telecommunication'), (SELECT `id` FROM `user` WHERE `email` = 'student15@clickattend.com')),
  ('Ritu Yadav', 16, (SELECT `id` FROM `department` WHERE `name` = 'Electronics and Telecommunication'), (SELECT `id` FROM `user` WHERE `email` = 'student16@clickattend.com')),
  ('Manish Pandey', 17, (SELECT `id` FROM `department` WHERE `name` = 'Electronics and Telecommunication'), (SELECT `id` FROM `user` WHERE `email` = 'student17@clickattend.com')),
  ('Swati Mishra', 18, (SELECT `id` FROM `department` WHERE `name` = 'Electronics and Telecommunication'), (SELECT `id` FROM `user` WHERE `email` = 'student18@clickattend.com')),
  ('Harshvardhan Rao', 19, (SELECT `id` FROM `department` WHERE `name` = 'Electronics and Telecommunication'), (SELECT `id` FROM `user` WHERE `email` = 'student19@clickattend.com')),
  ('Meera Menon', 20, (SELECT `id` FROM `department` WHERE `name` = 'Electronics and Telecommunication'), (SELECT `id` FROM `user` WHERE `email` = 'student20@clickattend.com'));





6.>


INSERT INTO `teacher` (`name`, `department_id`, `user_id`)
VALUES
  ('Prof. Diksha Gupta', (SELECT `id` FROM `department` WHERE `name` = 'Computer Engineering'), (SELECT `id` FROM `user` WHERE `email` = 'teacher1@clickattend.com')),
  ('Prof. Archna Patil', (SELECT `id` FROM `department` WHERE `name` = 'Computer Engineering'), (SELECT `id` FROM `user` WHERE `email` = 'teacher2@clickattend.com')),
  ('Prof. Kishor Gaikwad', (SELECT `id` FROM `department` WHERE `name` = 'Electronics and Telecommunication'), (SELECT `id` FROM `user` WHERE `email` = 'teacher3@clickattend.com')),
  ('Prof. Kavita Patil', (SELECT `id` FROM `department` WHERE `name` = 'Electronics and Telecommunication'), (SELECT `id` FROM `user` WHERE `email` = 'teacher4@clickattend.com'));

7.>

INSERT INTO `year` (`year`, `academic_year`)
VALUES (
  '2026',

  '2026-27'
);


8.>

INSERT INTO `subject` (`name`) VALUES ('DELD'), ('DSF'), ('CEPL'), ('Electronic Devices'), ('Signals Systems'), ('Digital Communication');

9.>
INSERT INTO `management` (`user_id`)
VALUES (
  (SELECT `id` FROM `user` WHERE `email` = 'management1@clickattend.com')
);


10.>

INSERT INTO `semester` (`sem`, `start`, `end`, `is_activate`, `year_id`) VALUES ( 'odd', '2026-07-01', '2026-12-15', TRUE, (SELECT `id` FROM `year` WHERE `academic_year` = '2026-27') )


11.>

INSERT INTO `departmentsubject` (`department_id`, `subject_id`)
VALUES

  ((SELECT `id` FROM `department` WHERE `name` = 'Computer Engineering'), (SELECT `id` FROM `subject` WHERE `name` = 'DELD')),
  ((SELECT `id` FROM `department` WHERE `name` = 'Computer Engineering'), (SELECT `id` FROM `subject` WHERE `name` = 'DSF')),
  ((SELECT `id` FROM `department` WHERE `name` = 'Computer Engineering'), (SELECT `id` FROM `subject` WHERE `name` = 'CEPL')),

 
  ((SELECT `id` FROM `department` WHERE `name` = 'Electronics and Telecommunication'), (SELECT `id` FROM `subject` WHERE `name` = 'Electronic Devices')),
  ((SELECT `id` FROM `department` WHERE `name` = 'Electronics and Telecommunication'), (SELECT `id` FROM `subject` WHERE `name` = 'Signals Systems')),
  ((SELECT `id` FROM `department` WHERE `name` = 'Electronics and Telecommunication'), (SELECT `id` FROM `subject` WHERE `name` = 'Digital Communication'));


12.>

INSERT INTO `studentsubject` (`department_subject`, `student_id`) SELECT ds.`id`, s.`id` FROM `student` s CROSS JOIN ( SELECT `id` FROM `departmentsubject` WHERE `id` BETWEEN 1 AND 3 ) ds WHERE s.`id` BETWEEN 1 AND 10;


13.>

INSERT INTO `studentsubject` (`department_subject`, `student_id`) SELECT ds.`id`, s.`id` FROM `student` s CROSS JOIN ( SELECT `id` FROM `departmentsubject` WHERE `id` BETWEEN 4 AND 6 ) ds WHERE s.`id` BETWEEN 11 AND 20;


14.>

INSERT INTO `teachersubject` (`teacher_id`, `department_subject`) 
 SELECT t.`id`, ds.`id` FROM `teacher` t JOIN `departmentsubject` ds WHERE t.`id` = 1 AND ds.`id` IN (1) UNION ALL 
 SELECT t.`id`, ds.`id` FROM `teacher` t JOIN `departmentsubject` ds WHERE t.`id` = 2 AND ds.`id` IN (2, 3) UNION ALL 
SELECT t.`id`, ds.`id` FROM `teacher` t JOIN `departmentsubject` ds WHERE t.`id` = 3 AND ds.`id` IN (4) UNION ALL 
 SELECT t.`id`, ds.`id` FROM `teacher` t JOIN `departmentsubject` ds WHERE t.`id` = 4 AND ds.`id` IN (5, 6);


15.>


INSERT INTO `attendancesession` (`department_subject`, `date`)
VALUES
  
  (1, '2026-11-24'),
  (2, '2026-11-24'),
  (3, '2026-11-24'),
  (4, '2026-11-24'),
  (5, '2026-11-24'),
  (6, '2026-11-24'),

  
  (1, '2026-11-25'),
  (2, '2026-11-25'),
  (3, '2026-11-25'),
  (4, '2026-11-25'),
  (5, '2026-11-25'),
  (6, '2026-11-25'),

 
  (1, '2026-11-26'),
  (2, '2026-11-26'),
  (3, '2026-11-26'),
  (4, '2026-11-26'),
  (5, '2026-11-26'),
  (6, '2026-11-26'),

 
  (1, '2026-11-27'),
  (2, '2026-11-27'),
  (3, '2026-11-27'),
  (4, '2026-11-27'),
  (5, '2026-11-27'),
  (6, '2026-11-27'),

 
  (1, '2026-11-30'),
  (2, '2026-11-30'),
  (3, '2026-11-30'),
  (4, '2026-11-30'),
  (5, '2026-11-30'),
  (6, '2026-11-30');


16.>


INSERT INTO `attendancerecord` (`student_id`, `status`, `session_id`)
VALUES

  (1, 'P', 1), (2, 'P', 1), (3, 'A', 1), (4, 'P', 1), (5, 'P', 1), (6, 'P', 1), (7, 'A', 1), (8, 'P', 1), (9, 'P', 1), (10, 'P', 1),

  (1, 'P', 2), (2, 'A', 2), (3, 'P', 2), (4, 'P', 2), (5, 'P', 2), (6, 'P', 2), (7, 'P', 2), (8, 'A', 2), (9, 'P', 2), (10, 'P', 2),

  (1, 'P', 3), (2, 'P', 3), (3, 'P', 3), (4, 'A', 3), (5, 'P', 3), (6, 'P', 3), (7, 'P', 3), (8, 'P', 3), (9, 'A', 3), (10, 'P', 3),

  (11, 'P', 4), (12, 'P', 4), (13, 'P', 4), (14, 'A', 4), (15, 'P', 4), (16, 'P', 4), (17, 'P', 4), (18, 'A', 4), (19, 'P', 4), (20, 'P', 4),

  (11, 'P', 5), (12, 'A', 5), (13, 'P', 5), (14, 'P', 5), (15, 'P', 5), (16, 'P', 5), (17, 'A', 5), (18, 'P', 5), (19, 'P', 5), (20, 'P', 5),
 
  (11, 'A', 6), (12, 'P', 6), (13, 'P', 6), (14, 'P', 6), (15, 'P', 6), (16, 'A', 6), (17, 'P', 6), (18, 'P', 6), (19, 'P', 6), (20, 'P', 6),


  (1, 'P', 7), (2, 'P', 7), (3, 'P', 7), (4, 'P', 7), (5, 'A', 7), (6, 'P', 7), (7, 'P', 7), (8, 'P', 7), (9, 'P', 7), (10, 'A', 7),

  (1, 'A', 8), (2, 'P', 8), (3, 'P', 8), (4, 'P', 8), (5, 'P', 8), (6, 'A', 8), (7, 'P', 8), (8, 'P', 8), (9, 'P', 8), (10, 'P', 8),
  
  (1, 'P', 9), (2, 'P', 9), (3, 'A', 9), (4, 'P', 9), (5, 'P', 9), (6, 'P', 9), (7, 'A', 9), (8, 'P', 9), (9, 'P', 9), (10, 'P', 9),
  
  (11, 'P', 10), (12, 'P', 10), (13, 'A', 10), (14, 'P', 10), (15, 'P', 10), (16, 'P', 10), (17, 'P', 10), (18, 'P', 10), (19, 'A', 10), (20, 'P', 10),

  (11, 'P', 11), (12, 'P', 11), (13, 'P', 11), (14, 'A', 11), (15, 'P', 11), (16, 'P', 11), (17, 'P', 11), (18, 'A', 11), (19, 'P', 11), (20, 'P', 11),

  (11, 'P', 12), (12, 'P', 12), (13, 'P', 12), (14, 'P', 12), (15, 'A', 12), (16, 'P', 12), (17, 'P', 12), (18, 'P', 12), (19, 'P', 12), (20, 'A', 12),

  
 
  (1, 'P', 13), (2, 'A', 13), (3, 'P', 13), (4, 'P', 13), (5, 'P', 13), (6, 'P', 13), (7, 'P', 13), (8, 'A', 13), (9, 'P', 13), (10, 'P', 13),

  (1, 'P', 14), (2, 'P', 14), (3, 'P', 14), (4, 'A', 14), (5, 'P', 14), (6, 'P', 14), (7, 'P', 14), (8, 'P', 14), (9, 'A', 14), (10, 'P', 14),

  (1, 'P', 15), (2, 'P', 15), (3, 'P', 15), (4, 'P', 15), (5, 'A', 15), (6, 'P', 15), (7, 'P', 15), (8, 'P', 15), (9, 'P', 15), (10, 'A', 15),
 
  (11, 'A', 16), (12, 'P', 16), (13, 'P', 16), (14, 'P', 16), (15, 'P', 16), (16, 'A', 16), (17, 'P', 16), (18, 'P', 16), (19, 'P', 16), (20, 'P', 16),
  
  (11, 'P', 17), (12, 'P', 17), (13, 'A', 17), (14, 'P', 17), (15, 'P', 17), (16, 'P', 17), (17, 'P', 17), (18, 'P', 17), (19, 'A', 17), (20, 'P', 17),
  
  (11, 'P', 18), (12, 'A', 18), (13, 'P', 18), (14, 'P', 18), (15, 'P', 18), (16, 'P', 18), (17, 'A', 18), (18, 'P', 18), (19, 'P', 18), (20, 'P', 18),


  (1, 'A', 19), (2, 'P', 19), (3, 'P', 19), (4, 'P', 19), (5, 'P', 19), (6, 'A', 19), (7, 'P', 19), (8, 'P', 19), (9, 'P', 19), (10, 'P', 19),

  (1, 'P', 20), (2, 'P', 20), (3, 'A', 20), (4, 'P', 20), (5, 'P', 20), (6, 'P', 20), (7, 'A', 20), (8, 'P', 20), (9, 'P', 20), (10, 'P', 20),
 
  (1, 'P', 21), (2, 'A', 21), (3, 'P', 21), (4, 'P', 21), (5, 'P', 21), (6, 'P', 21), (7, 'P', 21), (8, 'A', 21), (9, 'P', 21), (10, 'P', 21),

  (11, 'P', 22), (12, 'P', 22), (13, 'P', 22), (14, 'P', 22), (15, 'A', 22), (16, 'P', 22), (17, 'P', 22), (18, 'P', 22), (19, 'P', 22), (20, 'A', 22),

  (11, 'P', 23), (12, 'P', 23), (13, 'P', 23), (14, 'A', 23), (15, 'P', 23), (16, 'P', 23), (17, 'P', 23), (18, 'A', 23), (19, 'P', 23), (20, 'P', 23),
  
  (11, 'P', 24), (12, 'P', 24), (13, 'A', 24), (14, 'P', 24), (15, 'P', 24), (16, 'P', 24), (17, 'P', 24), (18, 'P', 24), (19, 'A', 24), (20, 'P', 24),



  (1, 'P', 25), (2, 'P', 25), (3, 'P', 25), (4, 'A', 25), (5, 'P', 25), (6, 'P', 25), (7, 'P', 25), (8, 'P', 25), (9, 'A', 25), (10, 'P', 25),
 
  (1, 'P', 26), (2, 'P', 26), (3, 'P', 26), (4, 'P', 26), (5, 'A', 26), (6, 'P', 26), (7, 'P', 26), (8, 'P', 26), (9, 'P', 26), (10, 'A', 26),

  (1, 'A', 27), (2, 'P', 27), (3, 'P', 27), (4, 'P', 27), (5, 'P', 27), (6, 'A', 27), (7, 'P', 27), (8, 'P', 27), (9, 'P', 27), (10, 'P', 27),
  
  (11, 'P', 28), (12, 'A', 28), (13, 'P', 28), (14, 'P', 28), (15, 'P', 28), (16, 'P', 28), (17, 'A', 28), (18, 'P', 28), (19, 'P', 28), (20, 'P', 28),

  (11, 'A', 29), (12, 'P', 29), (13, 'P', 29), (14, 'P', 29), (15, 'P', 29), (16, 'A', 29), (17, 'P', 29), (18, 'P', 29), (19, 'P', 29), (20, 'P', 29),
  
  (11, 'P', 30), (12, 'P', 30), (13, 'P', 30), (14, 'P', 30), (15, 'A', 30), (16, 'P', 30), (17, 'P', 30), (18, 'P', 30), (19, 'P', 30), (20, 'A', 30);

```