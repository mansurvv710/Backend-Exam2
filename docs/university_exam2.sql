--
-- PostgreSQL database dump
--


-- Dumped from database version 18.7
-- Dumped by pg_dump version 18.7

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

ALTER TABLE IF EXISTS ONLY public.tuition_payments DROP CONSTRAINT IF EXISTS tuition_payments_student_id_fkey;
ALTER TABLE IF EXISTS ONLY public.tuition_payments DROP CONSTRAINT IF EXISTS tuition_payments_semester_id_fkey;
ALTER TABLE IF EXISTS ONLY public.teachers DROP CONSTRAINT IF EXISTS teachers_supervisor_id_fkey;
ALTER TABLE IF EXISTS ONLY public.teachers DROP CONSTRAINT IF EXISTS teachers_department_id_fkey;
ALTER TABLE IF EXISTS ONLY public.submissions DROP CONSTRAINT IF EXISTS submissions_student_id_fkey;
ALTER TABLE IF EXISTS ONLY public.submissions DROP CONSTRAINT IF EXISTS submissions_assignment_id_fkey;
ALTER TABLE IF EXISTS ONLY public.students DROP CONSTRAINT IF EXISTS students_group_id_fkey;
ALTER TABLE IF EXISTS ONLY public.student_scholarships DROP CONSTRAINT IF EXISTS student_scholarships_student_id_fkey;
ALTER TABLE IF EXISTS ONLY public.student_scholarships DROP CONSTRAINT IF EXISTS student_scholarships_semester_id_fkey;
ALTER TABLE IF EXISTS ONLY public.student_scholarships DROP CONSTRAINT IF EXISTS student_scholarships_scholarship_id_fkey;
ALTER TABLE IF EXISTS ONLY public.student_profiles DROP CONSTRAINT IF EXISTS student_profiles_student_id_fkey;
ALTER TABLE IF EXISTS ONLY public.student_parents DROP CONSTRAINT IF EXISTS student_parents_student_id_fkey;
ALTER TABLE IF EXISTS ONLY public.student_parents DROP CONSTRAINT IF EXISTS student_parents_parent_id_fkey;
ALTER TABLE IF EXISTS ONLY public.schedules DROP CONSTRAINT IF EXISTS schedules_room_id_fkey;
ALTER TABLE IF EXISTS ONLY public.schedules DROP CONSTRAINT IF EXISTS schedules_offering_id_fkey;
ALTER TABLE IF EXISTS ONLY public.rooms DROP CONSTRAINT IF EXISTS rooms_building_id_fkey;
ALTER TABLE IF EXISTS ONLY public.programs DROP CONSTRAINT IF EXISTS programs_department_id_fkey;
ALTER TABLE IF EXISTS ONLY public.lessons DROP CONSTRAINT IF EXISTS lessons_room_id_fkey;
ALTER TABLE IF EXISTS ONLY public.lessons DROP CONSTRAINT IF EXISTS lessons_offering_id_fkey;
ALTER TABLE IF EXISTS ONLY public.groups DROP CONSTRAINT IF EXISTS groups_program_id_fkey;
ALTER TABLE IF EXISTS ONLY public.groups DROP CONSTRAINT IF EXISTS groups_curator_id_fkey;
ALTER TABLE IF EXISTS ONLY public.exams DROP CONSTRAINT IF EXISTS exams_room_id_fkey;
ALTER TABLE IF EXISTS ONLY public.exams DROP CONSTRAINT IF EXISTS exams_offering_id_fkey;
ALTER TABLE IF EXISTS ONLY public.exam_results DROP CONSTRAINT IF EXISTS exam_results_student_id_fkey;
ALTER TABLE IF EXISTS ONLY public.exam_results DROP CONSTRAINT IF EXISTS exam_results_exam_id_fkey;
ALTER TABLE IF EXISTS ONLY public.enrollments DROP CONSTRAINT IF EXISTS enrollments_student_id_fkey;
ALTER TABLE IF EXISTS ONLY public.enrollments DROP CONSTRAINT IF EXISTS enrollments_offering_id_fkey;
ALTER TABLE IF EXISTS ONLY public.departments DROP CONSTRAINT IF EXISTS departments_faculty_id_fkey;
ALTER TABLE IF EXISTS ONLY public.courses DROP CONSTRAINT IF EXISTS courses_department_id_fkey;
ALTER TABLE IF EXISTS ONLY public.course_prerequisites DROP CONSTRAINT IF EXISTS course_prerequisites_prerequisite_id_fkey;
ALTER TABLE IF EXISTS ONLY public.course_prerequisites DROP CONSTRAINT IF EXISTS course_prerequisites_course_id_fkey;
ALTER TABLE IF EXISTS ONLY public.course_offerings DROP CONSTRAINT IF EXISTS course_offerings_teacher_id_fkey;
ALTER TABLE IF EXISTS ONLY public.course_offerings DROP CONSTRAINT IF EXISTS course_offerings_semester_id_fkey;
ALTER TABLE IF EXISTS ONLY public.course_offerings DROP CONSTRAINT IF EXISTS course_offerings_course_id_fkey;
ALTER TABLE IF EXISTS ONLY public.book_loans DROP CONSTRAINT IF EXISTS book_loans_student_id_fkey;
ALTER TABLE IF EXISTS ONLY public.book_loans DROP CONSTRAINT IF EXISTS book_loans_book_id_fkey;
ALTER TABLE IF EXISTS ONLY public.attendance DROP CONSTRAINT IF EXISTS attendance_student_id_fkey;
ALTER TABLE IF EXISTS ONLY public.attendance DROP CONSTRAINT IF EXISTS attendance_lesson_id_fkey;
ALTER TABLE IF EXISTS ONLY public.assignments DROP CONSTRAINT IF EXISTS assignments_offering_id_fkey;
DROP INDEX IF EXISTS public.users_email_unique;
DROP INDEX IF EXISTS public.tuition_payments_student_id;
DROP INDEX IF EXISTS public.tuition_payments_semester_id;
DROP INDEX IF EXISTS public.teachers_supervisor_id;
DROP INDEX IF EXISTS public.teachers_email_unique;
DROP INDEX IF EXISTS public.teachers_department_id;
DROP INDEX IF EXISTS public.submissions_student_id;
DROP INDEX IF EXISTS public.submissions_assignment_id_student_id;
DROP INDEX IF EXISTS public.students_group_id;
DROP INDEX IF EXISTS public.student_scholarships_student_id_scholarship_id_semester_id;
DROP INDEX IF EXISTS public.student_scholarships_semester_id;
DROP INDEX IF EXISTS public.student_scholarships_scholarship_id;
DROP INDEX IF EXISTS public.student_profiles_student_id_unique;
DROP INDEX IF EXISTS public.student_parents_student_id_parent_id;
DROP INDEX IF EXISTS public.student_parents_parent_id;
DROP INDEX IF EXISTS public.schedules_room_id;
DROP INDEX IF EXISTS public.schedules_offering_id;
DROP INDEX IF EXISTS public.rooms_building_id;
DROP INDEX IF EXISTS public.programs_department_id;
DROP INDEX IF EXISTS public.library_books_isbn_unique;
DROP INDEX IF EXISTS public.lessons_room_id;
DROP INDEX IF EXISTS public.lessons_offering_id;
DROP INDEX IF EXISTS public.groups_program_id;
DROP INDEX IF EXISTS public.groups_curator_id;
DROP INDEX IF EXISTS public.exams_room_id;
DROP INDEX IF EXISTS public.exams_offering_id;
DROP INDEX IF EXISTS public.exam_results_student_id;
DROP INDEX IF EXISTS public.exam_results_exam_id_student_id_is_retake;
DROP INDEX IF EXISTS public.enrollments_student_id_offering_id;
DROP INDEX IF EXISTS public.enrollments_offering_id;
DROP INDEX IF EXISTS public.departments_faculty_id;
DROP INDEX IF EXISTS public.courses_department_id;
DROP INDEX IF EXISTS public.courses_code_unique;
DROP INDEX IF EXISTS public.course_prerequisites_prerequisite_id;
DROP INDEX IF EXISTS public.course_prerequisites_course_id_prerequisite_id;
DROP INDEX IF EXISTS public.course_offerings_teacher_id;
DROP INDEX IF EXISTS public.course_offerings_semester_id;
DROP INDEX IF EXISTS public.course_offerings_course_id;
DROP INDEX IF EXISTS public.book_loans_student_id;
DROP INDEX IF EXISTS public.book_loans_book_id;
DROP INDEX IF EXISTS public.attendance_student_id;
DROP INDEX IF EXISTS public.attendance_lesson_id_student_id;
DROP INDEX IF EXISTS public.assignments_offering_id;
ALTER TABLE IF EXISTS ONLY public.users DROP CONSTRAINT IF EXISTS users_pkey;
ALTER TABLE IF EXISTS ONLY public.tuition_payments DROP CONSTRAINT IF EXISTS tuition_payments_pkey;
ALTER TABLE IF EXISTS ONLY public.teachers DROP CONSTRAINT IF EXISTS teachers_pkey;
ALTER TABLE IF EXISTS ONLY public.submissions DROP CONSTRAINT IF EXISTS submissions_pkey;
ALTER TABLE IF EXISTS ONLY public.students DROP CONSTRAINT IF EXISTS students_pkey;
ALTER TABLE IF EXISTS ONLY public.student_scholarships DROP CONSTRAINT IF EXISTS student_scholarships_pkey;
ALTER TABLE IF EXISTS ONLY public.student_profiles DROP CONSTRAINT IF EXISTS student_profiles_pkey;
ALTER TABLE IF EXISTS ONLY public.student_parents DROP CONSTRAINT IF EXISTS student_parents_pkey;
ALTER TABLE IF EXISTS ONLY public.semesters DROP CONSTRAINT IF EXISTS semesters_pkey;
ALTER TABLE IF EXISTS ONLY public.scholarships DROP CONSTRAINT IF EXISTS scholarships_pkey;
ALTER TABLE IF EXISTS ONLY public.schedules DROP CONSTRAINT IF EXISTS schedules_pkey;
ALTER TABLE IF EXISTS ONLY public.rooms DROP CONSTRAINT IF EXISTS rooms_pkey;
ALTER TABLE IF EXISTS ONLY public.programs DROP CONSTRAINT IF EXISTS programs_pkey;
ALTER TABLE IF EXISTS ONLY public.parents DROP CONSTRAINT IF EXISTS parents_pkey;
ALTER TABLE IF EXISTS ONLY public.library_books DROP CONSTRAINT IF EXISTS library_books_pkey;
ALTER TABLE IF EXISTS ONLY public.lessons DROP CONSTRAINT IF EXISTS lessons_pkey;
ALTER TABLE IF EXISTS ONLY public.groups DROP CONSTRAINT IF EXISTS groups_pkey;
ALTER TABLE IF EXISTS ONLY public.faculties DROP CONSTRAINT IF EXISTS faculties_pkey;
ALTER TABLE IF EXISTS ONLY public.exams DROP CONSTRAINT IF EXISTS exams_pkey;
ALTER TABLE IF EXISTS ONLY public.exam_results DROP CONSTRAINT IF EXISTS exam_results_pkey;
ALTER TABLE IF EXISTS ONLY public.enrollments DROP CONSTRAINT IF EXISTS enrollments_pkey;
ALTER TABLE IF EXISTS ONLY public.departments DROP CONSTRAINT IF EXISTS departments_pkey;
ALTER TABLE IF EXISTS ONLY public.courses DROP CONSTRAINT IF EXISTS courses_pkey;
ALTER TABLE IF EXISTS ONLY public.course_prerequisites DROP CONSTRAINT IF EXISTS course_prerequisites_pkey;
ALTER TABLE IF EXISTS ONLY public.course_offerings DROP CONSTRAINT IF EXISTS course_offerings_pkey;
ALTER TABLE IF EXISTS ONLY public.buildings DROP CONSTRAINT IF EXISTS buildings_pkey;
ALTER TABLE IF EXISTS ONLY public.book_loans DROP CONSTRAINT IF EXISTS book_loans_pkey;
ALTER TABLE IF EXISTS ONLY public.attendance DROP CONSTRAINT IF EXISTS attendance_pkey;
ALTER TABLE IF EXISTS ONLY public.assignments DROP CONSTRAINT IF EXISTS assignments_pkey;
ALTER TABLE IF EXISTS public.users ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.tuition_payments ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.teachers ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.submissions ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.students ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.student_scholarships ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.student_profiles ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.student_parents ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.semesters ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.scholarships ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.schedules ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.rooms ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.programs ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.parents ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.library_books ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.lessons ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.groups ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.faculties ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.exams ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.exam_results ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.enrollments ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.departments ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.courses ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.course_prerequisites ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.course_offerings ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.buildings ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.book_loans ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.attendance ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.assignments ALTER COLUMN id DROP DEFAULT;
DROP SEQUENCE IF EXISTS public.users_id_seq;
DROP TABLE IF EXISTS public.users;
DROP SEQUENCE IF EXISTS public.tuition_payments_id_seq;
DROP TABLE IF EXISTS public.tuition_payments;
DROP SEQUENCE IF EXISTS public.teachers_id_seq;
DROP TABLE IF EXISTS public.teachers;
DROP SEQUENCE IF EXISTS public.submissions_id_seq;
DROP TABLE IF EXISTS public.submissions;
DROP SEQUENCE IF EXISTS public.students_id_seq;
DROP TABLE IF EXISTS public.students;
DROP SEQUENCE IF EXISTS public.student_scholarships_id_seq;
DROP TABLE IF EXISTS public.student_scholarships;
DROP SEQUENCE IF EXISTS public.student_profiles_id_seq;
DROP TABLE IF EXISTS public.student_profiles;
DROP SEQUENCE IF EXISTS public.student_parents_id_seq;
DROP TABLE IF EXISTS public.student_parents;
DROP SEQUENCE IF EXISTS public.semesters_id_seq;
DROP TABLE IF EXISTS public.semesters;
DROP SEQUENCE IF EXISTS public.scholarships_id_seq;
DROP TABLE IF EXISTS public.scholarships;
DROP SEQUENCE IF EXISTS public.schedules_id_seq;
DROP TABLE IF EXISTS public.schedules;
DROP SEQUENCE IF EXISTS public.rooms_id_seq;
DROP TABLE IF EXISTS public.rooms;
DROP SEQUENCE IF EXISTS public.programs_id_seq;
DROP TABLE IF EXISTS public.programs;
DROP SEQUENCE IF EXISTS public.parents_id_seq;
DROP TABLE IF EXISTS public.parents;
DROP SEQUENCE IF EXISTS public.library_books_id_seq;
DROP TABLE IF EXISTS public.library_books;
DROP SEQUENCE IF EXISTS public.lessons_id_seq;
DROP TABLE IF EXISTS public.lessons;
DROP SEQUENCE IF EXISTS public.groups_id_seq;
DROP TABLE IF EXISTS public.groups;
DROP SEQUENCE IF EXISTS public.faculties_id_seq;
DROP TABLE IF EXISTS public.faculties;
DROP SEQUENCE IF EXISTS public.exams_id_seq;
DROP TABLE IF EXISTS public.exams;
DROP SEQUENCE IF EXISTS public.exam_results_id_seq;
DROP TABLE IF EXISTS public.exam_results;
DROP SEQUENCE IF EXISTS public.enrollments_id_seq;
DROP TABLE IF EXISTS public.enrollments;
DROP SEQUENCE IF EXISTS public.departments_id_seq;
DROP TABLE IF EXISTS public.departments;
DROP SEQUENCE IF EXISTS public.courses_id_seq;
DROP TABLE IF EXISTS public.courses;
DROP SEQUENCE IF EXISTS public.course_prerequisites_id_seq;
DROP TABLE IF EXISTS public.course_prerequisites;
DROP SEQUENCE IF EXISTS public.course_offerings_id_seq;
DROP TABLE IF EXISTS public.course_offerings;
DROP SEQUENCE IF EXISTS public.buildings_id_seq;
DROP TABLE IF EXISTS public.buildings;
DROP SEQUENCE IF EXISTS public.book_loans_id_seq;
DROP TABLE IF EXISTS public.book_loans;
DROP SEQUENCE IF EXISTS public.attendance_id_seq;
DROP TABLE IF EXISTS public.attendance;
DROP SEQUENCE IF EXISTS public.assignments_id_seq;
DROP TABLE IF EXISTS public.assignments;
SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: assignments; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.assignments (
    id integer NOT NULL,
    offering_id integer NOT NULL,
    title character varying(150) NOT NULL,
    description text,
    deadline timestamp with time zone NOT NULL,
    max_score integer NOT NULL
);


--
-- Name: assignments_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.assignments_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: assignments_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.assignments_id_seq OWNED BY public.assignments.id;


--
-- Name: attendance; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.attendance (
    id integer NOT NULL,
    lesson_id integer NOT NULL,
    student_id integer NOT NULL,
    is_present boolean NOT NULL,
    reason character varying(150)
);


--
-- Name: attendance_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.attendance_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: attendance_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.attendance_id_seq OWNED BY public.attendance.id;


--
-- Name: book_loans; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.book_loans (
    id integer NOT NULL,
    book_id integer NOT NULL,
    student_id integer NOT NULL,
    borrowed_at date NOT NULL,
    due_date date NOT NULL,
    returned_at date
);


--
-- Name: book_loans_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.book_loans_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: book_loans_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.book_loans_id_seq OWNED BY public.book_loans.id;


--
-- Name: buildings; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.buildings (
    id integer NOT NULL,
    name character varying(80) NOT NULL,
    address character varying(150) NOT NULL,
    floors integer NOT NULL
);


--
-- Name: buildings_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.buildings_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: buildings_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.buildings_id_seq OWNED BY public.buildings.id;


--
-- Name: course_offerings; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.course_offerings (
    id integer NOT NULL,
    course_id integer NOT NULL,
    semester_id integer NOT NULL,
    teacher_id integer NOT NULL,
    max_students integer NOT NULL
);


--
-- Name: course_offerings_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.course_offerings_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: course_offerings_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.course_offerings_id_seq OWNED BY public.course_offerings.id;


--
-- Name: course_prerequisites; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.course_prerequisites (
    id integer NOT NULL,
    course_id integer NOT NULL,
    prerequisite_id integer NOT NULL
);


--
-- Name: course_prerequisites_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.course_prerequisites_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: course_prerequisites_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.course_prerequisites_id_seq OWNED BY public.course_prerequisites.id;


--
-- Name: courses; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.courses (
    id integer NOT NULL,
    department_id integer NOT NULL,
    code character varying(15) NOT NULL,
    name character varying(120) NOT NULL,
    credits integer NOT NULL,
    description text
);


--
-- Name: courses_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.courses_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: courses_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.courses_id_seq OWNED BY public.courses.id;


--
-- Name: departments; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.departments (
    id integer NOT NULL,
    faculty_id integer NOT NULL,
    name character varying(100) NOT NULL,
    phone_number character varying(20)
);


--
-- Name: departments_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.departments_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: departments_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.departments_id_seq OWNED BY public.departments.id;


--
-- Name: enrollments; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.enrollments (
    id integer NOT NULL,
    student_id integer NOT NULL,
    offering_id integer NOT NULL,
    enrolled_at timestamp with time zone NOT NULL,
    final_grade integer
);


--
-- Name: enrollments_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.enrollments_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: enrollments_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.enrollments_id_seq OWNED BY public.enrollments.id;


--
-- Name: exam_results; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.exam_results (
    id integer NOT NULL,
    exam_id integer NOT NULL,
    student_id integer NOT NULL,
    score integer NOT NULL,
    is_retake boolean NOT NULL
);


--
-- Name: exam_results_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.exam_results_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: exam_results_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.exam_results_id_seq OWNED BY public.exam_results.id;


--
-- Name: exams; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.exams (
    id integer NOT NULL,
    offering_id integer NOT NULL,
    room_id integer NOT NULL,
    exam_type character varying(20) NOT NULL,
    exam_date timestamp with time zone NOT NULL,
    max_score integer NOT NULL
);


--
-- Name: exams_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.exams_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: exams_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.exams_id_seq OWNED BY public.exams.id;


--
-- Name: faculties; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.faculties (
    id integer NOT NULL,
    name character varying(100) NOT NULL,
    dean_name character varying(100),
    phone_number character varying(20),
    founded_year integer
);


--
-- Name: faculties_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.faculties_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: faculties_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.faculties_id_seq OWNED BY public.faculties.id;


--
-- Name: groups; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.groups (
    id integer NOT NULL,
    program_id integer NOT NULL,
    curator_id integer,
    name character varying(20) NOT NULL,
    start_year integer NOT NULL,
    language character varying(20) NOT NULL
);


--
-- Name: groups_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.groups_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: groups_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.groups_id_seq OWNED BY public.groups.id;


--
-- Name: lessons; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.lessons (
    id integer NOT NULL,
    offering_id integer NOT NULL,
    room_id integer,
    lesson_date date NOT NULL,
    topic character varying(200) NOT NULL,
    lesson_type character varying(20) NOT NULL
);


--
-- Name: lessons_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.lessons_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: lessons_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.lessons_id_seq OWNED BY public.lessons.id;


--
-- Name: library_books; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.library_books (
    id integer NOT NULL,
    title character varying(200) NOT NULL,
    author character varying(120) NOT NULL,
    isbn character varying(20),
    published_year integer,
    copies_total integer NOT NULL
);


--
-- Name: library_books_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.library_books_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: library_books_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.library_books_id_seq OWNED BY public.library_books.id;


--
-- Name: parents; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.parents (
    id integer NOT NULL,
    first_name character varying(50) NOT NULL,
    last_name character varying(50) NOT NULL,
    phone_number character varying(20) NOT NULL,
    workplace character varying(120)
);


--
-- Name: parents_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.parents_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: parents_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.parents_id_seq OWNED BY public.parents.id;


--
-- Name: programs; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.programs (
    id integer NOT NULL,
    department_id integer NOT NULL,
    name character varying(120) NOT NULL,
    degree_level character varying(20) NOT NULL,
    duration_years integer NOT NULL,
    yearly_fee numeric(12,2) NOT NULL
);


--
-- Name: programs_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.programs_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: programs_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.programs_id_seq OWNED BY public.programs.id;


--
-- Name: rooms; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.rooms (
    id integer NOT NULL,
    building_id integer NOT NULL,
    room_number character varying(10) NOT NULL,
    capacity integer NOT NULL,
    room_type character varying(20) NOT NULL,
    has_projector boolean NOT NULL
);


--
-- Name: rooms_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.rooms_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: rooms_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.rooms_id_seq OWNED BY public.rooms.id;


--
-- Name: schedules; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.schedules (
    id integer NOT NULL,
    offering_id integer NOT NULL,
    room_id integer NOT NULL,
    week_day integer NOT NULL,
    start_time time without time zone NOT NULL,
    end_time time without time zone NOT NULL
);


--
-- Name: schedules_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.schedules_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: schedules_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.schedules_id_seq OWNED BY public.schedules.id;


--
-- Name: scholarships; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.scholarships (
    id integer NOT NULL,
    name character varying(100) NOT NULL,
    monthly_amount numeric(12,2) NOT NULL,
    min_gpa numeric(3,2)
);


--
-- Name: scholarships_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.scholarships_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: scholarships_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.scholarships_id_seq OWNED BY public.scholarships.id;


--
-- Name: semesters; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.semesters (
    id integer NOT NULL,
    name character varying(30) NOT NULL,
    start_date date NOT NULL,
    end_date date NOT NULL
);


--
-- Name: semesters_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.semesters_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: semesters_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.semesters_id_seq OWNED BY public.semesters.id;


--
-- Name: student_parents; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.student_parents (
    id integer NOT NULL,
    student_id integer NOT NULL,
    parent_id integer NOT NULL,
    relation character varying(20) NOT NULL
);


--
-- Name: student_parents_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.student_parents_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: student_parents_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.student_parents_id_seq OWNED BY public.student_parents.id;


--
-- Name: student_profiles; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.student_profiles (
    id integer NOT NULL,
    student_id integer NOT NULL,
    passport_series character varying(10),
    home_address character varying(200),
    city character varying(60),
    has_dormitory boolean NOT NULL,
    photo_url character varying(255)
);


--
-- Name: student_profiles_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.student_profiles_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: student_profiles_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.student_profiles_id_seq OWNED BY public.student_profiles.id;


--
-- Name: student_scholarships; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.student_scholarships (
    id integer NOT NULL,
    student_id integer NOT NULL,
    scholarship_id integer NOT NULL,
    semester_id integer NOT NULL,
    awarded_at date NOT NULL
);


--
-- Name: student_scholarships_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.student_scholarships_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: student_scholarships_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.student_scholarships_id_seq OWNED BY public.student_scholarships.id;


--
-- Name: students; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.students (
    id integer NOT NULL,
    group_id integer NOT NULL,
    first_name character varying(50) NOT NULL,
    last_name character varying(50) NOT NULL,
    birth_date date NOT NULL,
    gender character varying(10) NOT NULL,
    email character varying(120),
    phone_number character varying(20),
    enrolled_at date NOT NULL,
    status character varying(20) NOT NULL
);


--
-- Name: students_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.students_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: students_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.students_id_seq OWNED BY public.students.id;


--
-- Name: submissions; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.submissions (
    id integer NOT NULL,
    assignment_id integer NOT NULL,
    student_id integer NOT NULL,
    submitted_at timestamp with time zone NOT NULL,
    file_url character varying(255),
    score integer
);


--
-- Name: submissions_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.submissions_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: submissions_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.submissions_id_seq OWNED BY public.submissions.id;


--
-- Name: teachers; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.teachers (
    id integer NOT NULL,
    department_id integer NOT NULL,
    supervisor_id integer,
    first_name character varying(50) NOT NULL,
    last_name character varying(50) NOT NULL,
    academic_degree character varying(30),
    email character varying(120) NOT NULL,
    phone_number character varying(20),
    hire_date date NOT NULL,
    salary numeric(12,2) NOT NULL
);


--
-- Name: teachers_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.teachers_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: teachers_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.teachers_id_seq OWNED BY public.teachers.id;


--
-- Name: tuition_payments; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.tuition_payments (
    id integer NOT NULL,
    student_id integer NOT NULL,
    semester_id integer NOT NULL,
    amount numeric(12,2) NOT NULL,
    method character varying(20) NOT NULL,
    paid_at timestamp with time zone NOT NULL
);


--
-- Name: tuition_payments_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.tuition_payments_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: tuition_payments_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.tuition_payments_id_seq OWNED BY public.tuition_payments.id;


--
-- Name: users; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.users (
    id integer NOT NULL,
    name character varying(100) NOT NULL,
    email character varying(120) NOT NULL,
    password character varying(255) NOT NULL,
    role character varying(20) DEFAULT 'student'::character varying NOT NULL
);


--
-- Name: users_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.users_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.users_id_seq OWNED BY public.users.id;


--
-- Name: assignments id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.assignments ALTER COLUMN id SET DEFAULT nextval('public.assignments_id_seq'::regclass);


--
-- Name: attendance id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.attendance ALTER COLUMN id SET DEFAULT nextval('public.attendance_id_seq'::regclass);


--
-- Name: book_loans id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.book_loans ALTER COLUMN id SET DEFAULT nextval('public.book_loans_id_seq'::regclass);


--
-- Name: buildings id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.buildings ALTER COLUMN id SET DEFAULT nextval('public.buildings_id_seq'::regclass);


--
-- Name: course_offerings id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.course_offerings ALTER COLUMN id SET DEFAULT nextval('public.course_offerings_id_seq'::regclass);


--
-- Name: course_prerequisites id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.course_prerequisites ALTER COLUMN id SET DEFAULT nextval('public.course_prerequisites_id_seq'::regclass);


--
-- Name: courses id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.courses ALTER COLUMN id SET DEFAULT nextval('public.courses_id_seq'::regclass);


--
-- Name: departments id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.departments ALTER COLUMN id SET DEFAULT nextval('public.departments_id_seq'::regclass);


--
-- Name: enrollments id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.enrollments ALTER COLUMN id SET DEFAULT nextval('public.enrollments_id_seq'::regclass);


--
-- Name: exam_results id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.exam_results ALTER COLUMN id SET DEFAULT nextval('public.exam_results_id_seq'::regclass);


--
-- Name: exams id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.exams ALTER COLUMN id SET DEFAULT nextval('public.exams_id_seq'::regclass);


--
-- Name: faculties id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.faculties ALTER COLUMN id SET DEFAULT nextval('public.faculties_id_seq'::regclass);


--
-- Name: groups id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.groups ALTER COLUMN id SET DEFAULT nextval('public.groups_id_seq'::regclass);


--
-- Name: lessons id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.lessons ALTER COLUMN id SET DEFAULT nextval('public.lessons_id_seq'::regclass);


--
-- Name: library_books id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.library_books ALTER COLUMN id SET DEFAULT nextval('public.library_books_id_seq'::regclass);


--
-- Name: parents id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.parents ALTER COLUMN id SET DEFAULT nextval('public.parents_id_seq'::regclass);


--
-- Name: programs id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.programs ALTER COLUMN id SET DEFAULT nextval('public.programs_id_seq'::regclass);


--
-- Name: rooms id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.rooms ALTER COLUMN id SET DEFAULT nextval('public.rooms_id_seq'::regclass);


--
-- Name: schedules id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.schedules ALTER COLUMN id SET DEFAULT nextval('public.schedules_id_seq'::regclass);


--
-- Name: scholarships id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.scholarships ALTER COLUMN id SET DEFAULT nextval('public.scholarships_id_seq'::regclass);


--
-- Name: semesters id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.semesters ALTER COLUMN id SET DEFAULT nextval('public.semesters_id_seq'::regclass);


--
-- Name: student_parents id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.student_parents ALTER COLUMN id SET DEFAULT nextval('public.student_parents_id_seq'::regclass);


--
-- Name: student_profiles id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.student_profiles ALTER COLUMN id SET DEFAULT nextval('public.student_profiles_id_seq'::regclass);


--
-- Name: student_scholarships id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.student_scholarships ALTER COLUMN id SET DEFAULT nextval('public.student_scholarships_id_seq'::regclass);


--
-- Name: students id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.students ALTER COLUMN id SET DEFAULT nextval('public.students_id_seq'::regclass);


--
-- Name: submissions id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.submissions ALTER COLUMN id SET DEFAULT nextval('public.submissions_id_seq'::regclass);


--
-- Name: teachers id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.teachers ALTER COLUMN id SET DEFAULT nextval('public.teachers_id_seq'::regclass);


--
-- Name: tuition_payments id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.tuition_payments ALTER COLUMN id SET DEFAULT nextval('public.tuition_payments_id_seq'::regclass);


--
-- Name: users id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public.users_id_seq'::regclass);


--
-- Data for Name: assignments; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.assignments VALUES (1, 1, '1-amaliy ish: Algoritmlar', 'Saralash va qidirish algoritmlari', '2026-10-01 23:00:00+05', 100);
INSERT INTO public.assignments VALUES (2, 1, 'Oraliq nazorat loyihasi', 'Kichik konsol ilovasi', '2026-11-01 23:00:00+05', 50);
INSERT INTO public.assignments VALUES (3, 2, 'SQL so''rovlari loyihasi', 'Universitet bazasi uchun 10 ta so''rov', '2026-10-15 23:00:00+05', 100);
INSERT INTO public.assignments VALUES (4, 3, 'Klassifikatsiya modeli', 'Iris to''plamida model o''qitish', '2026-10-20 23:00:00+05', 100);
INSERT INTO public.assignments VALUES (5, 4, 'Buxgalteriya balansi tahlili', 'Namunaviy korxona balansi', '2026-10-10 23:00:00+05', 100);


--
-- Data for Name: attendance; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.attendance VALUES (1, 1, 1, true, NULL);
INSERT INTO public.attendance VALUES (2, 1, 2, true, NULL);
INSERT INTO public.attendance VALUES (3, 1, 3, true, NULL);
INSERT INTO public.attendance VALUES (4, 1, 4, false, 'Kasal bo''lgani uchun');
INSERT INTO public.attendance VALUES (5, 2, 1, true, NULL);
INSERT INTO public.attendance VALUES (6, 2, 2, true, NULL);
INSERT INTO public.attendance VALUES (7, 2, 3, false, 'Oilaviy sabab');
INSERT INTO public.attendance VALUES (8, 2, 4, true, NULL);
INSERT INTO public.attendance VALUES (9, 3, 1, true, NULL);
INSERT INTO public.attendance VALUES (10, 3, 2, true, NULL);
INSERT INTO public.attendance VALUES (11, 4, 1, true, NULL);
INSERT INTO public.attendance VALUES (12, 4, 2, false, 'Transport muammosi');
INSERT INTO public.attendance VALUES (13, 5, 3, true, NULL);
INSERT INTO public.attendance VALUES (14, 5, 4, true, NULL);
INSERT INTO public.attendance VALUES (15, 6, 3, true, NULL);
INSERT INTO public.attendance VALUES (16, 6, 4, false, 'Kasal');
INSERT INTO public.attendance VALUES (17, 7, 5, true, NULL);
INSERT INTO public.attendance VALUES (18, 7, 6, true, NULL);
INSERT INTO public.attendance VALUES (19, 8, 5, false, 'Oldindan ruxsat olingan');
INSERT INTO public.attendance VALUES (20, 8, 6, true, NULL);


--
-- Data for Name: book_loans; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.book_loans VALUES (1, 1, 1, '2026-10-01', '2026-10-15', '2026-10-12');
INSERT INTO public.book_loans VALUES (2, 2, 1, '2026-11-01', '2026-11-15', NULL);
INSERT INTO public.book_loans VALUES (3, 3, 3, '2026-11-05', '2026-11-19', NULL);
INSERT INTO public.book_loans VALUES (4, 2, 2, '2026-11-10', '2026-11-24', '2026-11-20');


--
-- Data for Name: buildings; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.buildings VALUES (1, 'Asosiy o''quv binosi', 'Toshkent shahri, Universitet ko''chasi 4', 5);
INSERT INTO public.buildings VALUES (2, 'B blok (laboratoriya binosi)', 'Toshkent shahri, Universitet ko''chasi 4B', 3);


--
-- Data for Name: course_offerings; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.course_offerings VALUES (1, 1, 1, 2, 30);
INSERT INTO public.course_offerings VALUES (2, 2, 1, 2, 25);
INSERT INTO public.course_offerings VALUES (3, 3, 1, 3, 20);
INSERT INTO public.course_offerings VALUES (4, 4, 1, 4, 30);


--
-- Data for Name: course_prerequisites; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.course_prerequisites VALUES (1, 2, 1);


--
-- Data for Name: courses; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.courses VALUES (1, 1, 'CS101', 'Dasturlash asoslari', 6, 'Algoritmlar va C++ tiliga kirish');
INSERT INTO public.courses VALUES (2, 1, 'CS201', 'Ma''lumotlar bazasi', 5, 'Relyatsion ma''lumotlar bazalari va SQL');
INSERT INTO public.courses VALUES (3, 2, 'AI101', 'Sun''iy intellektga kirish', 6, 'Mashinaviy o''rganish asoslari');
INSERT INTO public.courses VALUES (4, 3, 'ACC101', 'Buxgalteriya hisobi asoslari', 5, 'Moliyaviy hisobot va balans');


--
-- Data for Name: departments; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.departments VALUES (1, 1, 'Dasturiy injiniring kafedrasi', '+998712345681');
INSERT INTO public.departments VALUES (2, 1, 'Sun''iy intellekt kafedrasi', '+998712345682');
INSERT INTO public.departments VALUES (3, 2, 'Buxgalteriya hisobi va audit kafedrasi', '+998712345683');


--
-- Data for Name: enrollments; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.enrollments VALUES (1, 1, 1, '2026-09-03 14:00:00+05', 88);
INSERT INTO public.enrollments VALUES (2, 2, 1, '2026-09-03 14:00:00+05', 76);
INSERT INTO public.enrollments VALUES (3, 3, 1, '2026-09-03 14:00:00+05', 92);
INSERT INTO public.enrollments VALUES (4, 4, 1, '2026-09-03 14:00:00+05', 81);
INSERT INTO public.enrollments VALUES (5, 1, 2, '2026-09-03 14:00:00+05', 84);
INSERT INTO public.enrollments VALUES (6, 2, 2, '2026-09-03 14:00:00+05', NULL);
INSERT INTO public.enrollments VALUES (7, 3, 3, '2026-09-03 14:00:00+05', 90);
INSERT INTO public.enrollments VALUES (8, 4, 3, '2026-09-03 14:00:00+05', 78);
INSERT INTO public.enrollments VALUES (9, 5, 4, '2026-09-03 14:00:00+05', 82);
INSERT INTO public.enrollments VALUES (10, 6, 4, '2026-09-03 14:00:00+05', 88);


--
-- Data for Name: exam_results; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.exam_results VALUES (1, 1, 1, 88, false);
INSERT INTO public.exam_results VALUES (2, 1, 2, 76, false);
INSERT INTO public.exam_results VALUES (3, 1, 3, 92, false);
INSERT INTO public.exam_results VALUES (4, 1, 4, 81, false);
INSERT INTO public.exam_results VALUES (5, 2, 1, 84, false);
INSERT INTO public.exam_results VALUES (6, 2, 2, 52, false);
INSERT INTO public.exam_results VALUES (7, 2, 2, 71, true);
INSERT INTO public.exam_results VALUES (8, 3, 3, 90, false);
INSERT INTO public.exam_results VALUES (9, 3, 4, 78, false);
INSERT INTO public.exam_results VALUES (10, 4, 5, 82, false);
INSERT INTO public.exam_results VALUES (11, 4, 6, 88, false);


--
-- Data for Name: exams; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.exams VALUES (1, 1, 1, 'midterm', '2026-10-25 14:00:00+05', 100);
INSERT INTO public.exams VALUES (2, 2, 2, 'midterm', '2026-10-26 14:00:00+05', 100);
INSERT INTO public.exams VALUES (3, 3, 3, 'midterm', '2026-10-27 14:00:00+05', 100);
INSERT INTO public.exams VALUES (4, 4, 4, 'midterm', '2026-10-28 14:00:00+05', 100);


--
-- Data for Name: faculties; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.faculties VALUES (1, 'Kompyuter injiniringi fakulteti', 'Bahodir Ismoilov', '+998712345671', 1995);
INSERT INTO public.faculties VALUES (2, 'Iqtisodiyot fakulteti', 'Malika Saidova', '+998712345672', 1998);


--
-- Data for Name: groups; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.groups VALUES (1, 1, 2, 'DI-101', 2024, 'o''zbek');
INSERT INTO public.groups VALUES (2, 2, 3, 'AI-101', 2024, 'o''zbek');
INSERT INTO public.groups VALUES (3, 3, 4, 'BUX-101', 2024, 'o''zbek');


--
-- Data for Name: lessons; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.lessons VALUES (1, 1, 1, '2026-09-07', 'Kirish va algoritmlar', 'lecture');
INSERT INTO public.lessons VALUES (2, 1, 2, '2026-09-14', 'Amaliy mashg''ulot: C++ asoslari', 'practice');
INSERT INTO public.lessons VALUES (3, 2, 3, '2026-09-08', 'Relyatsion model', 'lecture');
INSERT INTO public.lessons VALUES (4, 2, 4, '2026-09-15', 'SQL so''rovlari', 'lab');
INSERT INTO public.lessons VALUES (5, 3, 3, '2026-09-09', 'Neyron tarmoqlar asoslari', 'lecture');
INSERT INTO public.lessons VALUES (6, 3, 4, '2026-09-16', 'Python va NumPy bilan ishlash', 'lab');
INSERT INTO public.lessons VALUES (7, 4, 1, '2026-09-10', 'Buxgalteriya hisobi tushunchasi', 'lecture');
INSERT INTO public.lessons VALUES (8, 4, 2, '2026-09-17', 'Buxgalteriya balansini tuzish', 'seminar');


--
-- Data for Name: library_books; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.library_books VALUES (1, 'Python dasturlash asoslari', 'Anvar G''aniyev', '978-9943-01-001-1', 2022, 5);
INSERT INTO public.library_books VALUES (2, 'Ma''lumotlar bazasi tizimlari', 'Ravshan Hamdamov', '978-9943-01-002-8', 2021, 3);
INSERT INTO public.library_books VALUES (3, 'Sun''iy intellekt asoslari', 'Stuart Russell, Peter Norvig', '978-9943-01-003-5', 2023, 2);


--
-- Data for Name: parents; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.parents VALUES (1, 'Rustam', 'Alimov', '+998901230001', 'Toshkent shahar hokimligi');
INSERT INTO public.parents VALUES (2, 'Gulnora', 'Qodirova', '+998901230002', 'Yunusobod tibbiyot markazi');
INSERT INTO public.parents VALUES (3, 'Anvar', 'Rustamov', '+998901230003', 'Samarqand davlat universiteti');
INSERT INTO public.parents VALUES (4, 'Dilbar', 'Nazarova', '+998901230004', 'Namangan bank filiali');
INSERT INTO public.parents VALUES (5, 'Farhod', 'Sultonov', '+998901230005', 'Farg''ona viloyat hokimligi');
INSERT INTO public.parents VALUES (6, 'Mavluda', 'Ergasheva', '+998901230006', 'Buxoro savdo markazi');


--
-- Data for Name: programs; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.programs VALUES (1, 1, 'Dasturiy injiniring', 'bakalavr', 4, 18000000.00);
INSERT INTO public.programs VALUES (2, 2, 'Sun''iy intellekt', 'bakalavr', 4, 20000000.00);
INSERT INTO public.programs VALUES (3, 3, 'Buxgalteriya hisobi va audit', 'bakalavr', 4, 14000000.00);


--
-- Data for Name: rooms; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.rooms VALUES (1, 1, '101', 60, 'lecture', true);
INSERT INTO public.rooms VALUES (2, 1, '102', 30, 'practice', false);
INSERT INTO public.rooms VALUES (3, 2, '201', 40, 'lab', true);
INSERT INTO public.rooms VALUES (4, 2, '202', 25, 'seminar', true);


--
-- Data for Name: schedules; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.schedules VALUES (1, 1, 1, 1, '09:00:00', '10:30:00');
INSERT INTO public.schedules VALUES (2, 2, 2, 2, '11:00:00', '12:30:00');
INSERT INTO public.schedules VALUES (3, 3, 3, 3, '13:30:00', '15:00:00');
INSERT INTO public.schedules VALUES (4, 4, 4, 4, '15:10:00', '16:40:00');


--
-- Data for Name: scholarships; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.scholarships VALUES (1, 'Prezident stipendiyasi', 2500000.00, 4.50);
INSERT INTO public.scholarships VALUES (2, 'Davlat stipendiyasi', 1200000.00, 3.50);


--
-- Data for Name: semesters; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.semesters VALUES (1, '2026-2027 1-semestr', '2026-09-01', '2027-01-25');
INSERT INTO public.semesters VALUES (2, '2026-2027 2-semestr', '2027-02-01', '2027-06-20');


--
-- Data for Name: student_parents; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.student_parents VALUES (1, 1, 1, 'father');
INSERT INTO public.student_parents VALUES (2, 2, 2, 'mother');
INSERT INTO public.student_parents VALUES (3, 3, 3, 'father');
INSERT INTO public.student_parents VALUES (4, 4, 4, 'mother');
INSERT INTO public.student_parents VALUES (5, 5, 5, 'father');
INSERT INTO public.student_parents VALUES (6, 6, 6, 'mother');


--
-- Data for Name: student_profiles; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.student_profiles VALUES (1, 1, 'AB1234567', 'Chilonzor tumani, 12-uy', 'Toshkent', true, 'https://cdn.university.uz/photos/student-1.jpg');
INSERT INTO public.student_profiles VALUES (2, 2, 'AC2345678', 'Yunusobod tumani, 45-uy', 'Toshkent', false, 'https://cdn.university.uz/photos/student-2.jpg');
INSERT INTO public.student_profiles VALUES (3, 3, 'AD3456789', 'Samarqand shahri, Registon ko''chasi 8', 'Samarqand', true, 'https://cdn.university.uz/photos/student-3.jpg');
INSERT INTO public.student_profiles VALUES (4, 4, 'AE4567890', 'Namangan shahri, Navoiy ko''chasi 21', 'Namangan', false, 'https://cdn.university.uz/photos/student-4.jpg');
INSERT INTO public.student_profiles VALUES (5, 5, 'AF5678901', 'Farg''ona shahri, Mustaqillik ko''chasi 5', 'Farg''ona', true, 'https://cdn.university.uz/photos/student-5.jpg');
INSERT INTO public.student_profiles VALUES (6, 6, 'AG6789012', 'Buxoro shahri, Bahouddin Naqshband 17', 'Buxoro', false, 'https://cdn.university.uz/photos/student-6.jpg');


--
-- Data for Name: student_scholarships; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.student_scholarships VALUES (1, 1, 1, 1, '2026-09-05');
INSERT INTO public.student_scholarships VALUES (2, 3, 2, 1, '2026-09-05');
INSERT INTO public.student_scholarships VALUES (3, 5, 2, 1, '2026-09-05');


--
-- Data for Name: students; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.students VALUES (1, 1, 'Jasur', 'Alimov', '2006-03-12', 'erkak', 'jasur.alimov@student.uz', '+998931110001', '2024-09-02', 'active');
INSERT INTO public.students VALUES (2, 1, 'Madina', 'Qodirova', '2006-07-25', 'ayol', 'madina.qodirova@student.uz', '+998931110002', '2024-09-02', 'active');
INSERT INTO public.students VALUES (3, 2, 'Bekzod', 'Rustamov', '2005-11-03', 'erkak', 'bekzod.rustamov@student.uz', '+998931110003', '2024-09-02', 'active');
INSERT INTO public.students VALUES (4, 2, 'Zulfiya', 'Nazarova', '2006-01-19', 'ayol', 'zulfiya.nazarova@student.uz', '+998931110004', '2024-09-02', 'active');
INSERT INTO public.students VALUES (5, 3, 'Otabek', 'Sultonov', '2005-09-30', 'erkak', 'otabek.sultonov@student.uz', '+998931110005', '2024-09-02', 'active');
INSERT INTO public.students VALUES (6, 3, 'Shahzoda', 'Ergasheva', '2006-05-14', 'ayol', 'shahzoda.ergasheva@student.uz', '+998931110006', '2024-09-02', 'active');


--
-- Data for Name: submissions; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.submissions VALUES (1, 1, 1, '2026-09-30 21:20:00+05', 'https://lms.university.uz/files/assignments/a1-s1.pdf', 92);
INSERT INTO public.submissions VALUES (2, 1, 2, '2026-09-30 22:05:00+05', 'https://lms.university.uz/files/assignments/a1-s2.pdf', 85);
INSERT INTO public.submissions VALUES (3, 2, 1, '2026-10-31 20:10:00+05', 'https://lms.university.uz/files/assignments/a2-s1.zip', 45);
INSERT INTO public.submissions VALUES (4, 2, 2, '2026-10-31 21:40:00+05', 'https://lms.university.uz/files/assignments/a2-s2.zip', 40);
INSERT INTO public.submissions VALUES (5, 3, 1, '2026-10-14 17:00:00+05', 'https://lms.university.uz/files/assignments/a3-s1.sql', 88);
INSERT INTO public.submissions VALUES (6, 3, 2, '2026-10-14 18:30:00+05', 'https://lms.university.uz/files/assignments/a3-s2.sql', 76);
INSERT INTO public.submissions VALUES (7, 4, 3, '2026-10-19 15:15:00+05', 'https://lms.university.uz/files/assignments/a4-s3.ipynb', 91);
INSERT INTO public.submissions VALUES (8, 4, 4, '2026-10-19 16:45:00+05', 'https://lms.university.uz/files/assignments/a4-s4.ipynb', 79);
INSERT INTO public.submissions VALUES (9, 5, 5, '2026-10-09 19:00:00+05', 'https://lms.university.uz/files/assignments/a5-s5.xlsx', 84);
INSERT INTO public.submissions VALUES (10, 5, 6, '2026-10-09 20:20:00+05', 'https://lms.university.uz/files/assignments/a5-s6.xlsx', 90);


--
-- Data for Name: teachers; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.teachers VALUES (1, 1, NULL, 'Aziz', 'Karimov', 'professor', 'aziz.karimov@university.uz', '+998901112201', '2010-09-01', 12000000.00);
INSERT INTO public.teachers VALUES (2, 1, 1, 'Dilnoza', 'Rahimova', 'dotsent', 'dilnoza.rahimova@university.uz', '+998901112202', '2016-09-01', 8500000.00);
INSERT INTO public.teachers VALUES (3, 2, 1, 'Sardor', 'Toshmatov', 'PhD', 'sardor.toshmatov@university.uz', '+998901112203', '2019-01-15', 9000000.00);
INSERT INTO public.teachers VALUES (4, 3, NULL, 'Nodira', 'Yusupova', 'katta o''qituvchi', 'nodira.yusupova@university.uz', '+998901112204', '2014-09-01', 7800000.00);


--
-- Data for Name: tuition_payments; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.tuition_payments VALUES (1, 1, 1, 9000000.00, 'bank', '2026-09-01 15:00:00+05');
INSERT INTO public.tuition_payments VALUES (2, 2, 1, 9000000.00, 'click', '2026-09-02 16:30:00+05');
INSERT INTO public.tuition_payments VALUES (3, 3, 1, 10000000.00, 'payme', '2026-09-02 19:15:00+05');
INSERT INTO public.tuition_payments VALUES (4, 4, 1, 10000000.00, 'bank', '2026-09-03 14:45:00+05');
INSERT INTO public.tuition_payments VALUES (5, 5, 1, 7000000.00, 'click', '2026-09-04 18:20:00+05');
INSERT INTO public.tuition_payments VALUES (6, 6, 1, 7000000.00, 'bank', '2026-09-05 21:00:00+05');


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.users VALUES (1, 'Aziz Karimov (Admin)', 'admin@university.uz', '$2b$10$nsEQUCrbC6ceNnDMEAZT8.Smfd1tcIMWDT98ea7ghR8wKQG1P60m2', 'admin');
INSERT INTO public.users VALUES (2, 'Dilnoza Rahimova (Teacher)', 'teacher@university.uz', '$2b$10$ehKi0CA5rBggADB22.xSFuTHpeIgZgfiKMCGO8yMbjCC.7YUFN6Ui', 'teacher');
INSERT INTO public.users VALUES (3, 'Jasur Alimov (Student)', 'student@university.uz', '$2b$10$AtyLOnF6RcOsfI4x1UhWiOf7ZPt7J4y7mecJFg75Q6fLaCXviovDO', 'student');


--
-- Name: assignments_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.assignments_id_seq', 5, true);


--
-- Name: attendance_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.attendance_id_seq', 20, true);


--
-- Name: book_loans_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.book_loans_id_seq', 4, true);


--
-- Name: buildings_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.buildings_id_seq', 2, true);


--
-- Name: course_offerings_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.course_offerings_id_seq', 4, true);


--
-- Name: course_prerequisites_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.course_prerequisites_id_seq', 1, true);


--
-- Name: courses_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.courses_id_seq', 4, true);


--
-- Name: departments_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.departments_id_seq', 3, true);


--
-- Name: enrollments_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.enrollments_id_seq', 10, true);


--
-- Name: exam_results_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.exam_results_id_seq', 11, true);


--
-- Name: exams_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.exams_id_seq', 4, true);


--
-- Name: faculties_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.faculties_id_seq', 2, true);


--
-- Name: groups_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.groups_id_seq', 3, true);


--
-- Name: lessons_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.lessons_id_seq', 8, true);


--
-- Name: library_books_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.library_books_id_seq', 3, true);


--
-- Name: parents_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.parents_id_seq', 6, true);


--
-- Name: programs_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.programs_id_seq', 3, true);


--
-- Name: rooms_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.rooms_id_seq', 4, true);


--
-- Name: schedules_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.schedules_id_seq', 4, true);


--
-- Name: scholarships_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.scholarships_id_seq', 2, true);


--
-- Name: semesters_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.semesters_id_seq', 2, true);


--
-- Name: student_parents_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.student_parents_id_seq', 6, true);


--
-- Name: student_profiles_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.student_profiles_id_seq', 6, true);


--
-- Name: student_scholarships_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.student_scholarships_id_seq', 3, true);


--
-- Name: students_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.students_id_seq', 6, true);


--
-- Name: submissions_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.submissions_id_seq', 10, true);


--
-- Name: teachers_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.teachers_id_seq', 4, true);


--
-- Name: tuition_payments_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.tuition_payments_id_seq', 6, true);


--
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.users_id_seq', 3, true);


--
-- Name: assignments assignments_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.assignments
    ADD CONSTRAINT assignments_pkey PRIMARY KEY (id);


--
-- Name: attendance attendance_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.attendance
    ADD CONSTRAINT attendance_pkey PRIMARY KEY (id);


--
-- Name: book_loans book_loans_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.book_loans
    ADD CONSTRAINT book_loans_pkey PRIMARY KEY (id);


--
-- Name: buildings buildings_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.buildings
    ADD CONSTRAINT buildings_pkey PRIMARY KEY (id);


--
-- Name: course_offerings course_offerings_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.course_offerings
    ADD CONSTRAINT course_offerings_pkey PRIMARY KEY (id);


--
-- Name: course_prerequisites course_prerequisites_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.course_prerequisites
    ADD CONSTRAINT course_prerequisites_pkey PRIMARY KEY (id);


--
-- Name: courses courses_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.courses
    ADD CONSTRAINT courses_pkey PRIMARY KEY (id);


--
-- Name: departments departments_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.departments
    ADD CONSTRAINT departments_pkey PRIMARY KEY (id);


--
-- Name: enrollments enrollments_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.enrollments
    ADD CONSTRAINT enrollments_pkey PRIMARY KEY (id);


--
-- Name: exam_results exam_results_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.exam_results
    ADD CONSTRAINT exam_results_pkey PRIMARY KEY (id);


--
-- Name: exams exams_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.exams
    ADD CONSTRAINT exams_pkey PRIMARY KEY (id);


--
-- Name: faculties faculties_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.faculties
    ADD CONSTRAINT faculties_pkey PRIMARY KEY (id);


--
-- Name: groups groups_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.groups
    ADD CONSTRAINT groups_pkey PRIMARY KEY (id);


--
-- Name: lessons lessons_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.lessons
    ADD CONSTRAINT lessons_pkey PRIMARY KEY (id);


--
-- Name: library_books library_books_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.library_books
    ADD CONSTRAINT library_books_pkey PRIMARY KEY (id);


--
-- Name: parents parents_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.parents
    ADD CONSTRAINT parents_pkey PRIMARY KEY (id);


--
-- Name: programs programs_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.programs
    ADD CONSTRAINT programs_pkey PRIMARY KEY (id);


--
-- Name: rooms rooms_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.rooms
    ADD CONSTRAINT rooms_pkey PRIMARY KEY (id);


--
-- Name: schedules schedules_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.schedules
    ADD CONSTRAINT schedules_pkey PRIMARY KEY (id);


--
-- Name: scholarships scholarships_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.scholarships
    ADD CONSTRAINT scholarships_pkey PRIMARY KEY (id);


--
-- Name: semesters semesters_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.semesters
    ADD CONSTRAINT semesters_pkey PRIMARY KEY (id);


--
-- Name: student_parents student_parents_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.student_parents
    ADD CONSTRAINT student_parents_pkey PRIMARY KEY (id);


--
-- Name: student_profiles student_profiles_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.student_profiles
    ADD CONSTRAINT student_profiles_pkey PRIMARY KEY (id);


--
-- Name: student_scholarships student_scholarships_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.student_scholarships
    ADD CONSTRAINT student_scholarships_pkey PRIMARY KEY (id);


--
-- Name: students students_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.students
    ADD CONSTRAINT students_pkey PRIMARY KEY (id);


--
-- Name: submissions submissions_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.submissions
    ADD CONSTRAINT submissions_pkey PRIMARY KEY (id);


--
-- Name: teachers teachers_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.teachers
    ADD CONSTRAINT teachers_pkey PRIMARY KEY (id);


--
-- Name: tuition_payments tuition_payments_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.tuition_payments
    ADD CONSTRAINT tuition_payments_pkey PRIMARY KEY (id);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: assignments_offering_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX assignments_offering_id ON public.assignments USING btree (offering_id);


--
-- Name: attendance_lesson_id_student_id; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX attendance_lesson_id_student_id ON public.attendance USING btree (lesson_id, student_id);


--
-- Name: attendance_student_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX attendance_student_id ON public.attendance USING btree (student_id);


--
-- Name: book_loans_book_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX book_loans_book_id ON public.book_loans USING btree (book_id);


--
-- Name: book_loans_student_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX book_loans_student_id ON public.book_loans USING btree (student_id);


--
-- Name: course_offerings_course_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX course_offerings_course_id ON public.course_offerings USING btree (course_id);


--
-- Name: course_offerings_semester_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX course_offerings_semester_id ON public.course_offerings USING btree (semester_id);


--
-- Name: course_offerings_teacher_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX course_offerings_teacher_id ON public.course_offerings USING btree (teacher_id);


--
-- Name: course_prerequisites_course_id_prerequisite_id; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX course_prerequisites_course_id_prerequisite_id ON public.course_prerequisites USING btree (course_id, prerequisite_id);


--
-- Name: course_prerequisites_prerequisite_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX course_prerequisites_prerequisite_id ON public.course_prerequisites USING btree (prerequisite_id);


--
-- Name: courses_code_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX courses_code_unique ON public.courses USING btree (code);


--
-- Name: courses_department_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX courses_department_id ON public.courses USING btree (department_id);


--
-- Name: departments_faculty_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX departments_faculty_id ON public.departments USING btree (faculty_id);


--
-- Name: enrollments_offering_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX enrollments_offering_id ON public.enrollments USING btree (offering_id);


--
-- Name: enrollments_student_id_offering_id; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX enrollments_student_id_offering_id ON public.enrollments USING btree (student_id, offering_id);


--
-- Name: exam_results_exam_id_student_id_is_retake; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX exam_results_exam_id_student_id_is_retake ON public.exam_results USING btree (exam_id, student_id, is_retake);


--
-- Name: exam_results_student_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX exam_results_student_id ON public.exam_results USING btree (student_id);


--
-- Name: exams_offering_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX exams_offering_id ON public.exams USING btree (offering_id);


--
-- Name: exams_room_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX exams_room_id ON public.exams USING btree (room_id);


--
-- Name: groups_curator_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX groups_curator_id ON public.groups USING btree (curator_id);


--
-- Name: groups_program_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX groups_program_id ON public.groups USING btree (program_id);


--
-- Name: lessons_offering_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX lessons_offering_id ON public.lessons USING btree (offering_id);


--
-- Name: lessons_room_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX lessons_room_id ON public.lessons USING btree (room_id);


--
-- Name: library_books_isbn_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX library_books_isbn_unique ON public.library_books USING btree (isbn);


--
-- Name: programs_department_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX programs_department_id ON public.programs USING btree (department_id);


--
-- Name: rooms_building_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX rooms_building_id ON public.rooms USING btree (building_id);


--
-- Name: schedules_offering_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX schedules_offering_id ON public.schedules USING btree (offering_id);


--
-- Name: schedules_room_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX schedules_room_id ON public.schedules USING btree (room_id);


--
-- Name: student_parents_parent_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX student_parents_parent_id ON public.student_parents USING btree (parent_id);


--
-- Name: student_parents_student_id_parent_id; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX student_parents_student_id_parent_id ON public.student_parents USING btree (student_id, parent_id);


--
-- Name: student_profiles_student_id_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX student_profiles_student_id_unique ON public.student_profiles USING btree (student_id);


--
-- Name: student_scholarships_scholarship_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX student_scholarships_scholarship_id ON public.student_scholarships USING btree (scholarship_id);


--
-- Name: student_scholarships_semester_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX student_scholarships_semester_id ON public.student_scholarships USING btree (semester_id);


--
-- Name: student_scholarships_student_id_scholarship_id_semester_id; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX student_scholarships_student_id_scholarship_id_semester_id ON public.student_scholarships USING btree (student_id, scholarship_id, semester_id);


--
-- Name: students_group_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX students_group_id ON public.students USING btree (group_id);


--
-- Name: submissions_assignment_id_student_id; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX submissions_assignment_id_student_id ON public.submissions USING btree (assignment_id, student_id);


--
-- Name: submissions_student_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX submissions_student_id ON public.submissions USING btree (student_id);


--
-- Name: teachers_department_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX teachers_department_id ON public.teachers USING btree (department_id);


--
-- Name: teachers_email_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX teachers_email_unique ON public.teachers USING btree (email);


--
-- Name: teachers_supervisor_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX teachers_supervisor_id ON public.teachers USING btree (supervisor_id);


--
-- Name: tuition_payments_semester_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX tuition_payments_semester_id ON public.tuition_payments USING btree (semester_id);


--
-- Name: tuition_payments_student_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX tuition_payments_student_id ON public.tuition_payments USING btree (student_id);


--
-- Name: users_email_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX users_email_unique ON public.users USING btree (email);


--
-- Name: assignments assignments_offering_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.assignments
    ADD CONSTRAINT assignments_offering_id_fkey FOREIGN KEY (offering_id) REFERENCES public.course_offerings(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: attendance attendance_lesson_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.attendance
    ADD CONSTRAINT attendance_lesson_id_fkey FOREIGN KEY (lesson_id) REFERENCES public.lessons(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: attendance attendance_student_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.attendance
    ADD CONSTRAINT attendance_student_id_fkey FOREIGN KEY (student_id) REFERENCES public.students(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: book_loans book_loans_book_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.book_loans
    ADD CONSTRAINT book_loans_book_id_fkey FOREIGN KEY (book_id) REFERENCES public.library_books(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: book_loans book_loans_student_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.book_loans
    ADD CONSTRAINT book_loans_student_id_fkey FOREIGN KEY (student_id) REFERENCES public.students(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: course_offerings course_offerings_course_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.course_offerings
    ADD CONSTRAINT course_offerings_course_id_fkey FOREIGN KEY (course_id) REFERENCES public.courses(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: course_offerings course_offerings_semester_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.course_offerings
    ADD CONSTRAINT course_offerings_semester_id_fkey FOREIGN KEY (semester_id) REFERENCES public.semesters(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: course_offerings course_offerings_teacher_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.course_offerings
    ADD CONSTRAINT course_offerings_teacher_id_fkey FOREIGN KEY (teacher_id) REFERENCES public.teachers(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: course_prerequisites course_prerequisites_course_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.course_prerequisites
    ADD CONSTRAINT course_prerequisites_course_id_fkey FOREIGN KEY (course_id) REFERENCES public.courses(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: course_prerequisites course_prerequisites_prerequisite_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.course_prerequisites
    ADD CONSTRAINT course_prerequisites_prerequisite_id_fkey FOREIGN KEY (prerequisite_id) REFERENCES public.courses(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: courses courses_department_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.courses
    ADD CONSTRAINT courses_department_id_fkey FOREIGN KEY (department_id) REFERENCES public.departments(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: departments departments_faculty_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.departments
    ADD CONSTRAINT departments_faculty_id_fkey FOREIGN KEY (faculty_id) REFERENCES public.faculties(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: enrollments enrollments_offering_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.enrollments
    ADD CONSTRAINT enrollments_offering_id_fkey FOREIGN KEY (offering_id) REFERENCES public.course_offerings(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: enrollments enrollments_student_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.enrollments
    ADD CONSTRAINT enrollments_student_id_fkey FOREIGN KEY (student_id) REFERENCES public.students(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: exam_results exam_results_exam_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.exam_results
    ADD CONSTRAINT exam_results_exam_id_fkey FOREIGN KEY (exam_id) REFERENCES public.exams(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: exam_results exam_results_student_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.exam_results
    ADD CONSTRAINT exam_results_student_id_fkey FOREIGN KEY (student_id) REFERENCES public.students(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: exams exams_offering_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.exams
    ADD CONSTRAINT exams_offering_id_fkey FOREIGN KEY (offering_id) REFERENCES public.course_offerings(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: exams exams_room_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.exams
    ADD CONSTRAINT exams_room_id_fkey FOREIGN KEY (room_id) REFERENCES public.rooms(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: groups groups_curator_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.groups
    ADD CONSTRAINT groups_curator_id_fkey FOREIGN KEY (curator_id) REFERENCES public.teachers(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: groups groups_program_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.groups
    ADD CONSTRAINT groups_program_id_fkey FOREIGN KEY (program_id) REFERENCES public.programs(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: lessons lessons_offering_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.lessons
    ADD CONSTRAINT lessons_offering_id_fkey FOREIGN KEY (offering_id) REFERENCES public.course_offerings(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: lessons lessons_room_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.lessons
    ADD CONSTRAINT lessons_room_id_fkey FOREIGN KEY (room_id) REFERENCES public.rooms(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: programs programs_department_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.programs
    ADD CONSTRAINT programs_department_id_fkey FOREIGN KEY (department_id) REFERENCES public.departments(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: rooms rooms_building_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.rooms
    ADD CONSTRAINT rooms_building_id_fkey FOREIGN KEY (building_id) REFERENCES public.buildings(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: schedules schedules_offering_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.schedules
    ADD CONSTRAINT schedules_offering_id_fkey FOREIGN KEY (offering_id) REFERENCES public.course_offerings(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: schedules schedules_room_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.schedules
    ADD CONSTRAINT schedules_room_id_fkey FOREIGN KEY (room_id) REFERENCES public.rooms(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: student_parents student_parents_parent_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.student_parents
    ADD CONSTRAINT student_parents_parent_id_fkey FOREIGN KEY (parent_id) REFERENCES public.parents(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: student_parents student_parents_student_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.student_parents
    ADD CONSTRAINT student_parents_student_id_fkey FOREIGN KEY (student_id) REFERENCES public.students(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: student_profiles student_profiles_student_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.student_profiles
    ADD CONSTRAINT student_profiles_student_id_fkey FOREIGN KEY (student_id) REFERENCES public.students(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: student_scholarships student_scholarships_scholarship_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.student_scholarships
    ADD CONSTRAINT student_scholarships_scholarship_id_fkey FOREIGN KEY (scholarship_id) REFERENCES public.scholarships(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: student_scholarships student_scholarships_semester_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.student_scholarships
    ADD CONSTRAINT student_scholarships_semester_id_fkey FOREIGN KEY (semester_id) REFERENCES public.semesters(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: student_scholarships student_scholarships_student_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.student_scholarships
    ADD CONSTRAINT student_scholarships_student_id_fkey FOREIGN KEY (student_id) REFERENCES public.students(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: students students_group_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.students
    ADD CONSTRAINT students_group_id_fkey FOREIGN KEY (group_id) REFERENCES public.groups(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: submissions submissions_assignment_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.submissions
    ADD CONSTRAINT submissions_assignment_id_fkey FOREIGN KEY (assignment_id) REFERENCES public.assignments(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: submissions submissions_student_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.submissions
    ADD CONSTRAINT submissions_student_id_fkey FOREIGN KEY (student_id) REFERENCES public.students(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: teachers teachers_department_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.teachers
    ADD CONSTRAINT teachers_department_id_fkey FOREIGN KEY (department_id) REFERENCES public.departments(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: teachers teachers_supervisor_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.teachers
    ADD CONSTRAINT teachers_supervisor_id_fkey FOREIGN KEY (supervisor_id) REFERENCES public.teachers(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: tuition_payments tuition_payments_semester_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.tuition_payments
    ADD CONSTRAINT tuition_payments_semester_id_fkey FOREIGN KEY (semester_id) REFERENCES public.semesters(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: tuition_payments tuition_payments_student_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.tuition_payments
    ADD CONSTRAINT tuition_payments_student_id_fkey FOREIGN KEY (student_id) REFERENCES public.students(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- PostgreSQL database dump complete
--


