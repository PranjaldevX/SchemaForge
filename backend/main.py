from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI(title="SchemaForge API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ColumnDef(BaseModel):
    name: str
    type: str
    isPrimary: bool = False
    isUnique: bool = False
    isNullable: bool = True
    defaultValue: Optional[str] = None
    foreignKey: Optional[str] = None

class TableDef(BaseModel):
    tableName: str
    columns: List[ColumnDef]
    compositeUnique: List[str] = []

class SchemaRequest(BaseModel):
    tables: List[TableDef]
    framework: str = "sqlalchemy"

def generate_sqlalchemy(tables):
    code = "from sqlalchemy import Column, Integer, String, Boolean, ForeignKey, Float, DateTime, UniqueConstraint\n"
    code += "from sqlalchemy.orm import declarative_base, relationship\n\n"
    code += "Base = declarative_base()\n\n"
    
    if not tables:
        return "# No tables defined in schema.\n"
    
    for table in tables:
        class_name = "".join(word.capitalize() for word in table.tableName.split("_"))
        code += f"class {class_name}(Base):\n"
        code += f"    __tablename__ = '{table.tableName}'\n\n"
        
        if table.compositeUnique:
            code += "    __table_args__ = (\n"
            for comp in table.compositeUnique:
                cols_str = ", ".join([f"'{c.strip()}'" for c in comp.split(',')])
                comp_name = comp.replace(', ', '_').replace(',', '_')
                code += f"        UniqueConstraint({cols_str}, name='uq_{table.tableName}_{comp_name}'),\n"
            code += "    )\n\n"
        
        for col in table.columns:
            type_mapping = {"Int": "Integer", "String": "String", "Boolean": "Boolean", "Float": "Float", "DateTime": "DateTime"}
            sa_type = type_mapping.get(col.type, "String")
            
            attrs = [sa_type]
            if col.foreignKey:
                attrs.append(f"ForeignKey('{col.foreignKey}')")
            if col.isPrimary:
                attrs.append("primary_key=True")
                attrs.append("index=True")
            if col.isUnique:
                attrs.append("unique=True")
            if col.isNullable is False:
                attrs.append("nullable=False")
            if col.defaultValue:
                attrs.append(f"default='{col.defaultValue}'")
                
            attr_str = ", ".join(attrs)
            code += f"    {col.name} = Column({attr_str})\n"
        code += "\n"
    return code

def generate_prisma(tables):
    code = "generator client {\n  provider = \"prisma-client-js\"\n}\n\n"
    code += "datasource db {\n  provider = \"postgresql\"\n  url      = env(\"DATABASE_URL\")\n}\n\n"
    
    if not tables:
        return "// No tables defined in schema.\n"
        
    for table in tables:
        class_name = "".join(word.capitalize() for word in table.tableName.split("_"))
        code += f"model {class_name} {{\n"
        
        for col in table.columns:
            type_mapping = {"Integer": "Int", "String": "String", "Boolean": "Boolean", "Float": "Float", "DateTime": "DateTime"}
            prisma_type = type_mapping.get(col.type, "String")
            
            if col.isNullable is True and not col.isPrimary:
                prisma_type += "?"
                
            attrs = ""
            if col.isPrimary:
                attrs += " @id @default(autoincrement())"
            if col.isUnique:
                attrs += " @unique"
            if col.defaultValue:
                attrs += f" @default(\"{col.defaultValue}\")"
            
            code += f"  {col.name} {prisma_type}{attrs}\n"
            
            if col.foreignKey:
                rel_table = col.foreignKey.split('.')[0]
                rel_class = "".join(word.capitalize() for word in rel_table.split("_"))
                code += f"  {rel_table} {rel_class} @relation(fields: [{col.name}], references: [id])\n"
                
        if table.compositeUnique:
            code += "\n"
            for comp in table.compositeUnique:
                cols_str = ", ".join([c.strip() for c in comp.split(',')])
                code += f"  @@unique([{cols_str}])\n"
                
        code += "}\n\n"
    return code

def generate_sql(tables):
    code = ""
    if not tables:
        return "-- No tables defined in schema.\n"
        
    for table in tables:
        code += f"CREATE TABLE {table.tableName} (\n"
        cols = []
        for col in table.columns:
            type_mapping = {"Integer": "INT", "String": "VARCHAR(255)", "Boolean": "BOOLEAN", "Float": "DECIMAL", "DateTime": "TIMESTAMP"}
            sql_type = type_mapping.get(col.type, "VARCHAR(255)")
            
            constraints = []
            if col.isPrimary:
                constraints.append("PRIMARY KEY")
            if col.isUnique:
                constraints.append("UNIQUE")
            if col.isNullable is False:
                constraints.append("NOT NULL")
            if col.defaultValue:
                constraints.append(f"DEFAULT '{col.defaultValue}'")
            if col.foreignKey:
                fk_table, fk_col = col.foreignKey.split('.')
                constraints.append(f"REFERENCES {fk_table}({fk_col})")
                
            cols.append(f"    {col.name} {sql_type} {' '.join(constraints)}".rstrip())
            
        if table.compositeUnique:
            for comp in table.compositeUnique:
                cols_str = ", ".join([c.strip() for c in comp.split(',')])
                cols.append(f"    UNIQUE ({cols_str})")
                
        code += ",\n".join(cols)
        code += "\n);\n\n"
    return code

@app.post("/api/generate")
def generate_code(request: SchemaRequest):
    if request.framework == "prisma":
        code = generate_prisma(request.tables)
    elif request.framework == "sql":
        code = generate_sql(request.tables)
    else:
        code = generate_sqlalchemy(request.tables)
        
    return {"code": code}
