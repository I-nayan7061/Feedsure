import os
from pathlib import Path
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from datetime import datetime

from app.models.schemas import (
    TestAnalysisRequest, TestResultResponse, QualityStatus, FeedType
)
from app.ai.engine import FeedSureAIEngine
from app.data.seed_data import SEED_TESTS, SEED_BATCHES, SEED_STORAGE_UNITS

# Locate potential compiled frontend static directory
POSSIBLE_DIST_PATHS = [
    os.environ.get("FRONTEND_DIST"),
    os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "frontend", "dist")),
    os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "dist")),
    os.path.abspath("dist"),
    os.path.abspath("static"),
]
FRONTEND_DIST = next(
    (p for p in POSSIBLE_DIST_PATHS if p and os.path.exists(p) and os.path.exists(os.path.join(p, "index.html"))),
    None
)

app = FastAPI(
    title="FeedSure AI — Smart Feed & Silage Testing API",
    description="SIH PS 26111: AI-Enabled Rapid Quality Assessment, Nutritional Prediction, Silage Fermentation Scoring, and Advisory Engine",
    version="1.0.0"
)

# Enable CORS for frontend development and Render static site
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory database initialized with official dummy dataset
test_store: List[Dict[str, Any]] = list(SEED_TESTS)
batch_store: List[Dict[str, Any]] = list(SEED_BATCHES)
storage_store: List[Dict[str, Any]] = list(SEED_STORAGE_UNITS)

@app.get("/api")
def api_info():
    return {
        "product": "FeedSure AI API",
        "subtitle": "Smart Feed & Silage Quality Testing System",
        "sih_ps_id": "26111",
        "ministry": "Ministry of Fisheries, Animal Husbandry & Dairying",
        "status": "Operational",
        "docs": "/docs"
    }

@app.get("/")
def root():
    if FRONTEND_DIST:
        index_path = os.path.join(FRONTEND_DIST, "index.html")
        if os.path.exists(index_path):
            return FileResponse(index_path)
    return api_info()

@app.get("/api/health")
def health_check():
    return {"status": "healthy", "timestamp": datetime.now().isoformat()}

# --- TEST ENDPOINTS ---

@app.get("/api/tests")
def get_all_tests(
    feed_type: Optional[str] = None,
    status: Optional[str] = None,
    search: Optional[str] = None
):
    results = test_store
    if feed_type:
        results = [t for t in results if feed_type.lower() in t["feed_type"].lower()]
    if status:
        results = [t for t in results if t["quality_status"].lower() == status.lower()]
    if search:
        s = search.lower()
        results = [
            t for t in results
            if s in t["sample_id"].lower() or s in t["farmer_name"].lower() or s in t["location"].lower()
        ]
    return {"total": len(results), "tests": results}

@app.get("/api/tests/{sample_id}")
def get_test_by_id(sample_id: str):
    for t in test_store:
        if t["sample_id"].lower() == sample_id.lower() or t["id"].lower() == sample_id.lower():
            return t
    raise HTTPException(status_code=404, detail="Test record not found")

@app.post("/api/tests/analyze", response_model=TestResultResponse)
def analyze_sample(request: TestAnalysisRequest):
    result = FeedSureAIEngine.evaluate_test(request)
    # Store locally in memory
    test_dict = result.model_dump()
    test_store.insert(0, test_dict)
    return result

# --- BATCH / QR PASSPORT ENDPOINTS ---

@app.get("/api/batches")
def get_all_batches():
    return {"batches": batch_store}

@app.get("/api/batches/{batch_id}")
def get_batch_by_id(batch_id: str):
    for b in batch_store:
        if b["batch_id"].lower() == batch_id.lower():
            # Attach related sample tests
            associated_tests = [t for t in test_store if t.get("batch_id") == b["batch_id"]]
            return {**b, "associated_tests": associated_tests}
    raise HTTPException(status_code=404, detail="Batch not found")

# --- STORAGE PIT MONITORING ENDPOINTS ---

@app.get("/api/storage/units")
def get_storage_units():
    return {"units": storage_store}

class ClimateSimPayload(BaseModel):
    temp_c: Optional[float] = None
    humidity_pct: Optional[float] = None
    moisture_pct: Optional[float] = None
    core_temp_c: Optional[float] = None
    ambient_humidity_pct: Optional[float] = None

@app.post("/api/storage/units/{unit_id}/simulate")
def simulate_storage_climate(
    unit_id: str, 
    temp_c: Optional[float] = None, 
    humidity_pct: Optional[float] = None, 
    moisture_pct: Optional[float] = None,
    payload: Optional[ClimateSimPayload] = None
):
    actual_temp = temp_c if temp_c is not None else (payload.temp_c if payload and payload.temp_c is not None else (payload.core_temp_c if payload and payload.core_temp_c is not None else 28.0))
    actual_hum = humidity_pct if humidity_pct is not None else (payload.humidity_pct if payload and payload.humidity_pct is not None else (payload.ambient_humidity_pct if payload and payload.ambient_humidity_pct is not None else 65.0))
    actual_moist = moisture_pct if moisture_pct is not None else (payload.moisture_pct if payload and payload.moisture_pct is not None else 68.0)

    for unit in storage_store:
        if unit["unit_id"].lower() == unit_id.lower():
            unit["core_temp_c"] = actual_temp
            unit["ambient_humidity_pct"] = actual_hum
            unit["moisture_pct"] = actual_moist
            unit["last_monitored"] = "Just now (Simulated)"
            
            # Recompute risk
            if actual_hum > 75 or actual_temp > 35 or actual_moist > 70:
                unit["risk_level"] = "High"
                unit["status"] = "WARNING: Aerobic Heating & Spoilage Detected"
            elif actual_hum > 68 or actual_temp > 30:
                unit["risk_level"] = "Medium"
                unit["status"] = "Caution: Elevated Ambient Humidity"
            else:
                unit["risk_level"] = "Low"
                unit["status"] = "Optimal Anaerobic Fermentation"
            return {"message": "Telemetry updated", "unit": unit}
    raise HTTPException(status_code=404, detail="Storage unit not found")

# --- COOPERATIVE & AUTHORITY ANALYTICS ---

@app.get("/api/analytics/summary")
def get_analytics_summary():
    total = len(test_store)
    good = sum(1 for t in test_store if t["quality_status"] == "Good")
    moderate = sum(1 for t in test_store if t["quality_status"] == "Moderate")
    poor = sum(1 for t in test_store if t["quality_status"] == "Poor")
    unsafe = sum(1 for t in test_store if t["quality_status"] == "Unsafe")
    
    aflatoxin_alerts = sum(
        1 for t in test_store
        if t.get("safety", {}).get("aflatoxin_screening_risk") in ["High", "Unsafe"]
    )
    adulteration_alerts = sum(
        1 for t in test_store
        if t.get("safety", {}).get("foreign_matter", "Not Detected") != "Not Detected"
        or t.get("safety", {}).get("urea_adulteration", "Not Detected") != "Not Detected"
    )

    return {
        "total_tests": total,
        "quality_distribution": {
            "Good": good,
            "Moderate": moderate,
            "Poor": poor,
            "Unsafe": unsafe
        },
        "quality_percentages": {
            "good_pct": round((good / total * 100), 1) if total else 0,
            "moderate_pct": round((moderate / total * 100), 1) if total else 0,
            "poor_or_unsafe_pct": round(((poor + unsafe) / total * 100), 1) if total else 0,
        },
        "critical_alerts": {
            "high_aflatoxin_cases": aflatoxin_alerts,
            "adulteration_cases": adulteration_alerts,
        },
        "regional_clusters": [
            {"district": "Satara", "tests": 12, "pass_rate_pct": 91.6, "risk": "Low"},
            {"district": "Pune (Baramati)", "tests": 18, "pass_rate_pct": 77.8, "risk": "Medium"},
            {"district": "Kolhapur", "tests": 8, "pass_rate_pct": 62.5, "risk": "High (Sand/Silica)"},
            {"district": "Belagavi", "tests": 10, "pass_rate_pct": 70.0, "risk": "Medium (Silage Spoilage)"},
            {"district": "Anand", "tests": 14, "pass_rate_pct": 85.7, "risk": "Low"},
        ]
    }

# --- OFFLINE SYNC ENDPOINT ---

@app.post("/api/sync")
def sync_offline_records(records: List[Dict[str, Any]]):
    synced_count = 0
    for rec in records:
        rec_id = rec.get("id") or rec.get("sample_id")
        existing = any(t["id"] == rec_id for t in test_store)
        if not existing:
            rec["is_synced"] = True
            test_store.insert(0, rec)
            synced_count += 1
    return {
        "status": "success",
        "synced_count": synced_count,
        "server_total": len(test_store),
        "timestamp": datetime.now().isoformat()
    }

# --- STATIC FILES & SPA FALLBACK FOR PRODUCTION / RENDER ---

if FRONTEND_DIST and os.path.exists(FRONTEND_DIST):
    assets_dir = os.path.join(FRONTEND_DIST, "assets")
    if os.path.exists(assets_dir):
        app.mount("/assets", StaticFiles(directory=assets_dir), name="assets")

    @app.get("/{full_path:path}")
    async def serve_spa(full_path: str):
        if full_path.startswith("api") or full_path in ["docs", "redoc", "openapi.json"]:
            raise HTTPException(status_code=404, detail="Not Found")
        file_path = os.path.join(FRONTEND_DIST, full_path)
        if full_path and os.path.isfile(file_path):
            return FileResponse(file_path)
        index_file = os.path.join(FRONTEND_DIST, "index.html")
        if os.path.exists(index_file):
            return FileResponse(index_file)
        raise HTTPException(status_code=404, detail="Not Found")

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run("app.main:app", host="0.0.0.0", port=port, reload=False)
