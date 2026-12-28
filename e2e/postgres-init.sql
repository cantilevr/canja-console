create database canja;
create role canja_owner login password 'canja_owner';
create role canja_app login password 'canja_app';
grant create on database canja to canja_owner;
