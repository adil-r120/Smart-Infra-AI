import os
import cv2
import numpy as np
import pytest
from main import get_yolo_models, redact_sensitive_info, _filter_pothole_false_positives, _deduplicate_overlapping_boxes

def test_yolo_models_loaded():
    pothole_m, general_m, multi_m = get_yolo_models()
    assert pothole_m is not None, "Pothole YOLO model must be loaded"
    assert general_m is not None, "General YOLO model must be loaded"

def test_privacy_redaction_gaussian_blur():
    # Create test image with mock bounding box
    img = np.ones((200, 200, 3), dtype=np.uint8) * 128
    detections = [
        {"class": "person", "bbox": [20, 20, 80, 80], "confidence": 0.95}
    ]
    redacted_img, was_redacted = redact_sensitive_info(img, detections)
    assert was_redacted is True
    assert redacted_img.shape == (200, 200, 3)

def test_non_sensitive_not_redacted():
    img = np.ones((200, 200, 3), dtype=np.uint8) * 128
    detections = [
        {"class": "pothole", "bbox": [10, 10, 50, 50], "confidence": 0.85}
    ]
    redacted_img, was_redacted = redact_sensitive_info(img, detections)
    assert was_redacted is False

def test_filter_pothole_overlapping_person():
    potholes = [
        {"class": "pothole", "bbox": [120, 80, 220, 180], "confidence": 0.54},
        {"class": "pothole", "bbox": [10, 300, 90, 360], "confidence": 0.72},
    ]
    objects = [
        {"class": "person", "bbox": [100, 40, 400, 420], "confidence": 0.93},
    ]
    filtered = _filter_pothole_false_positives(potholes, objects)
    assert len(filtered) == 1
    assert filtered[0]["bbox"] == [10, 300, 90, 360]

def test_deduplicate_nested_and_overlapping_potholes():
    potholes = [
        {"class": "pothole", "bbox": [46, 424, 467, 670], "confidence": 0.54},
        {"class": "pothole", "bbox": [180, 425, 431, 483], "confidence": 0.30},
        {"class": "pothole", "bbox": [258, 257, 545, 405], "confidence": 0.46},
    ]
    deduped = _deduplicate_overlapping_boxes(potholes)
    assert len(deduped) == 2
    assert [d["confidence"] for d in deduped] == [0.54, 0.46]

