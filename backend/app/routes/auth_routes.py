from datetime import datetime
from fastapi import APIRouter, HTTPException, status, Depends
from app.models import UserRegister, UserLogin, UserResponse, TokenResponse
from app.database import get_collection
from app.auth import hash_password, verify_password, create_access_token, get_current_user

router = APIRouter(prefix="/api/auth", tags=["auth"])

@router.post("/register", response_model=TokenResponse)
async def register(user_in: UserRegister):
    users = get_collection("users")
    existing = await users.find_one({"email": user_in.email.lower()})
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A user with this email already exists"
        )
    
    user_doc = {
        "name": user_in.name,
        "email": user_in.email.lower(),
        "password_hash": hash_password(user_in.password),
        "created_at": datetime.utcnow().isoformat()
    }
    result = await users.insert_one(user_doc)
    user_id = str(result.inserted_id)
    
    token = create_access_token({"sub": user_id, "email": user_doc["email"]})
    return TokenResponse(
        access_token=token,
        user=UserResponse(id=user_id, name=user_doc["name"], email=user_doc["email"], created_at=user_doc["created_at"])
    )

@router.post("/login", response_model=TokenResponse)
async def login(credentials: UserLogin):
    users = get_collection("users")
    user = await users.find_one({"email": credentials.email.lower()})
    if not user or not verify_password(credentials.password, user.get("password_hash", "")):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password"
        )
    
    token = create_access_token({"sub": str(user["_id"]), "email": user["email"]})
    return TokenResponse(
        access_token=token,
        user=UserResponse(id=str(user["_id"]), name=user["name"], email=user["email"], created_at=user.get("created_at"))
    )

@router.post("/demo-login", response_model=TokenResponse)
async def demo_login(persona: str = "fresher"):
    personas = {
        "fresher": ("Alex Morgan", "alex.fresher@resumepro.ai"),
        "developer": ("Sarah Chen", "sarah.dev@resumepro.ai"),
        "lead": ("David Miller", "david.lead@resumepro.ai")
    }
    name, email = personas.get(persona, personas["fresher"])
    users = get_collection("users")
    user = await users.find_one({"email": email})
    if not user:
        user_doc = {
            "name": name,
            "email": email,
            "password_hash": hash_password("DemoPassword123!"),
            "created_at": datetime.utcnow().isoformat(),
            "is_demo": True
        }
        res = await users.insert_one(user_doc)
        user_id = str(res.inserted_id)
    else:
        user_id = str(user["_id"])
        
    token = create_access_token({"sub": user_id, "email": email})
    return TokenResponse(
        access_token=token,
        user=UserResponse(id=user_id, name=name, email=email, created_at=datetime.utcnow().isoformat())
    )

@router.get("/me", response_model=UserResponse)
async def get_me(current_user: dict = Depends(get_current_user)):
    return UserResponse(
        id=str(current_user["_id"]),
        name=current_user["name"],
        email=current_user["email"],
        created_at=current_user.get("created_at")
    )
