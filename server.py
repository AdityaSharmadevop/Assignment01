from fastapi import APIRouter, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, ConfigDict
from datetime import datetime, timezone
from typing import List
import uuid
from motor.motor_asyncio import AsyncClient
import os
import uvicorn

app = FastAPI()

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

api_router = APIRouter()

# Database connection
DATABASE_URL = os.getenv("DATABASE_URL", "mongodb://localhost:27017")
client = AsyncClient(DATABASE_URL)
db = client.spice_darbar

# Status Check Models
class StatusCheckCreate(BaseModel):
    status: str

class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    status: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# Reservation Models
class ReservationCreate(BaseModel):
    firstName: str
    lastName: str
    email: str
    phone: str
    address: str = ""
    city: str = ""
    pinCode: str = ""
    date: str
    timing: str
    guests: str
    occasion: str
    seating: str
    specialRequests: str = ""

class Reservation(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    firstName: str
    lastName: str
    email: str
    phone: str
    address: str = ""
    city: str = ""
    pinCode: str = ""
    date: str
    timing: str
    guests: str
    occasion: str
    seating: str
    specialRequests: str = ""
    createdAt: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

# Reservation Routes
@api_router.post("/reservations", response_model=Reservation)
async def create_reservation(input: ReservationCreate):
    reservation_dict = input.model_dump()
    reservation_obj = Reservation(**reservation_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = reservation_obj.model_dump()
    doc['createdAt'] = doc['createdAt'].isoformat()
    
    _ = await db.reservations.insert_one(doc)
    return reservation_obj

@api_router.get("/reservations", response_model=List[Reservation])
async def get_reservations():
    # Exclude MongoDB's _id field from the query results
    reservations = await db.reservations.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for reservation in reservations:
        if isinstance(reservation.get('createdAt'), str):
            reservation['createdAt'] = datetime.fromisoformat(reservation['createdAt'])
    
    return reservations

# Include router with /api prefix
app.include_router(api_router, prefix="/api")

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8001)