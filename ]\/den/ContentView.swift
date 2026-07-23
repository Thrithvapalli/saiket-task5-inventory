//
//  ContentView.swift
//  den
//
//  Created by Thrithva Palli on 17/11/25.
//

#include<stdio.h>
main()
{
    struct student
    {
        char name[10];
        int rollno;
        float cgpa;
    }s1;
    printf("enter student details:\n");
    scanf("%s%d%f",s1.name,&s1.rollno,&s1.cgpa);
    printf("details are...:\n");
    printf("name:%s\nrollno:%d\ncgpa:%f\n",s1.name,s1.rollno,s1.cgpa);
    
    
    
    }
}
